---
title: "PostgreSQL work_mem: What It Does and How to Set It Safely"
description: What work_mem controls in PostgreSQL, how to tell when it's too small, a simple formula for choosing a value, and how to change it for one query, one user or the whole server.
date: 2026-12-23
category: Databases
readTime: 7 min read
---

**Short answer:** `work_mem` is the memory each sort or hash step in a query can use before PostgreSQL writes to disk. The default is **4 MB**. On a dedicated server with 32 GB of RAM and about 100 connections, **16 to 32 MB** is a sensible server-wide starting point. Raise it further only for the queries or users that need it.

The part that catches people out: it's a limit **per step**, not per query, per connection or per server.

## What work_mem does

When a query has to sort rows or build a hash table, PostgreSQL does that work in memory. If the data doesn't fit in `work_mem`, the rest goes to temporary files on disk. The query still gives the right answer, but it's usually slower.

These use it:

- **Sorts:** `ORDER BY`, `DISTINCT` and merge joins
- **Hash tables:** hash joins, and `GROUP BY` when it uses hashing

Looking up one row by its primary key uses almost none.

Hash steps can go higher. Their limit is `work_mem` multiplied by `hash_mem_multiplier`, which is 2.0 by default. So with the 4 MB default, one hash step can use up to 8 MB.

## Why a big value is dangerous

One query can have several sort and hash steps, and each gets its own allowance. If the query runs in parallel, each worker process gets its own too. Then multiply by every connection that's busy at the same time.

For example, 200 connections each running two sorts, with `work_mem` at 64 MB:

**200 × 2 × 64 MB = 25 GB**

That's on top of `shared_buffers`. On a 32 GB server, this can cause heavy swapping, or make Linux kill PostgreSQL processes to free memory.

PostgreSQL doesn't reserve this memory in advance, so a high setting can look fine for months, then fail on the busiest day.

## How to tell if work_mem is too small

**1. Check one query.** Run it with `EXPLAIN (ANALYZE, BUFFERS)`:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders ORDER BY total;
```

This runs the query for real, so take care with statements that change data. Look for the sort line:

```text
Sort Method: external merge  Disk: 51200kB
```

`external merge  Disk` means the sort didn't fit and used about 50 MB on disk. If it had fitted, you'd see something like `quicksort  Memory: 98304kB`.

For hash joins, look at `Batches`. `Batches: 1` means it stayed in memory. More than 1 means it spilled to disk.

**2. Check the whole database.** This shows how much has gone to temporary files since the statistics were last reset:

```sql
SELECT datname, temp_files, pg_size_pretty(temp_bytes) AS temp_size
FROM pg_stat_database
ORDER BY temp_bytes DESC NULLS LAST;
```

**3. Log the big ones.** This logs every temporary file of 10 MB or more, so you can find the queries behind them:

```sql
ALTER SYSTEM SET log_temp_files = '10MB';
SELECT pg_reload_conf();
```

A few spills are normal. A big monthly report can use the disk without causing any trouble. Look for queries that spill **often** and that people are waiting for.

## A simple formula for work_mem

Start with the memory that's left, and share it out:

**(RAM − shared_buffers − memory for the operating system) ÷ (max_connections × 3)**

The 3 is a rough allowance for queries with more than one sort or hash step. Treat the result as an upper limit, and start at about half of it.

| Server RAM | shared_buffers | Left for the system | Upper limit (100 connections) | Start with |
|---|---|---|---|---|
| 8 GB | 2 GB | 1 GB | about 17 MB | 8 MB |
| 16 GB | 4 GB | 2 GB | about 34 MB | 16 MB |
| 32 GB | 8 GB | 4 GB | about 68 MB | 32 MB |
| 64 GB | 16 GB | 8 GB | about 136 MB | 64 MB |

These are our rules of thumb for a server that runs only PostgreSQL, not official limits. With 500 connections instead of 100, divide the upper limit by five. If you have that many connections, a connection pooler such as PgBouncer often helps more than any memory setting.

## How to change work_mem

You don't need to restart PostgreSQL. Choose the smallest scope that solves the problem.

**For one transaction**, such as a heavy report. It goes back to normal by itself afterwards:

```sql
BEGIN;
SET LOCAL work_mem = '256MB';
SELECT * FROM orders ORDER BY total;
COMMIT;
```

**For your current session:**

```sql
SET work_mem = '128MB';
```

**For one user**, such as a reporting account. It applies the next time that user connects:

```sql
ALTER ROLE reporting SET work_mem = '128MB';
```

**For the whole server:**

```sql
ALTER SYSTEM SET work_mem = '32MB';
SELECT pg_reload_conf();
```

**Then check it:**

```sql
SHOW work_mem;
```

Always include the unit. `SET work_mem = 64` means 64 **kilobytes**, not megabytes.

## A safe way to tune it

1. **Find a slow query** that spills to disk, using the checks above.
2. **Try a higher value in your session only**, then run `EXPLAIN (ANALYZE, BUFFERS)` again. A sort usually needs more room in memory than it used on disk, so a 50 MB spill may need 100 MB or more.
3. **Compare the times.** If the query isn't clearly faster, memory wasn't the problem. A missing index is often the real cause.
4. **Keep the change small:** one transaction or one user if you can, the whole server only if many queries need it.
5. **Watch memory and swap** for a few busy days before you raise it again.

## work_mem, maintenance_work_mem and shared_buffers

| Setting | Used for | Default | Shared or per step? |
|---|---|---|---|
| `work_mem` | Sorts and hashes in queries | 4 MB | Per step |
| `maintenance_work_mem` | `VACUUM`, `CREATE INDEX`, adding foreign keys | 64 MB | Per maintenance job |
| `shared_buffers` | Caching table and index data | 128 MB (typical) | Shared by everyone |

`maintenance_work_mem` can safely be much higher than `work_mem`, because only a few of those jobs run at once. If an index build is slow, that's the one to raise.

## Frequently asked questions

**What is the default work_mem in PostgreSQL?**
4 MB. It's a cautious default that suits small servers, and it's often too low for reports on bigger ones.

**Does changing work_mem need a restart?**
No. `SET` works at once in your session. For the whole server, reload the configuration with `pg_reload_conf()`.

**Is work_mem per connection?**
No, it's per sort or hash step. One connection can use it several times over.

**Can I set work_mem to 1 GB?**
For a single session running one big job on a server with free memory, yes. As a server-wide setting, it's risky on almost any server.

**Why does my query still use the disk after I raised it?**
Check that the new value applies to your session with `SHOW work_mem`. A setting changed with `ALTER ROLE` only applies to new connections. Also remember that the sort may need more memory than the disk size you saw.

## Learn the rest of PostgreSQL memory

This guide covers one setting. Our free lesson on [PostgreSQL memory](/courses/postgresql/memory/) explains them all, with pictures and a full example for a 32 GB server. New to PostgreSQL? Start with the [free PostgreSQL course](/courses/postgresql/).
