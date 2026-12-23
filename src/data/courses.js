// "Courses" pages: video lessons in a series, each written out with its pictures.
// Made by private/youtube/export-courses.mjs, then reviewed. Lessons in order.
export const courses = [
  {
    "slug": "postgresql",
    "title": "PostgreSQL DBA Course",
    "short": "PostgreSQL",
    "description": "Learn PostgreSQL from zero, the way a database administrator needs it: what it is, where it came from, how it works inside, and how to run it. Free video lessons, each also written out with pictures.",
    "level": "Beginner to DBA",
    "playlist": "https://www.youtube.com/playlist?list=PLS6weA_IIhQ4",
    "lessons": [
      {
        "n": 1,
        "slug": "introduction",
        "youtubeId": "tL3P27NZj2Y",
        "uploaded": "2026-11-23T16:15:20Z",
        "seconds": 1868,
        "title": "PostgreSQL Full Introduction: Why, History, EDB and Architecture",
        "description": "What PostgreSQL is, why companies moved to it, where it came from, who supports it (community and EDB), and a first look at how it works inside: processes, memory, storage and the journey of a query.",
        "chapters": [
          [
            "0:00",
            "Intro and today's plan"
          ],
          [
            "1:09",
            "What is a database?"
          ],
          [
            "2:31",
            "Structured data and relational databases"
          ],
          [
            "3:19",
            "SQL basics"
          ],
          [
            "4:07",
            "Why companies looked for an alternative"
          ],
          [
            "5:10",
            "The wish list: free, OLTP and OLAP"
          ],
          [
            "7:03",
            "ACID: all or nothing"
          ],
          [
            "7:47",
            "Security and pg_hba.conf"
          ],
          [
            "8:30",
            "High availability and replication"
          ],
          [
            "9:59",
            "Disaster recovery and point-in-time recovery"
          ],
          [
            "11:15",
            "Logical and physical backups"
          ],
          [
            "11:56",
            "Why PostgreSQL ticks every box"
          ],
          [
            "12:42",
            "History: from Ingres to PostgreSQL"
          ],
          [
            "14:22",
            "Why an elephant?"
          ],
          [
            "14:44",
            "The licence and the community"
          ],
          [
            "16:10",
            "The early years: from doubt to trust"
          ],
          [
            "17:14",
            "Versions and releases"
          ],
          [
            "18:41",
            "DBMS of the Year"
          ],
          [
            "19:19",
            "Who supports PostgreSQL?"
          ],
          [
            "20:30",
            "EDB vs community PostgreSQL"
          ],
          [
            "23:22",
            "PostgreSQL today: cloud and extensions"
          ],
          [
            "24:32",
            "Interview tip and an Oracle-to-PostgreSQL map"
          ],
          [
            "25:20",
            "Why learn the architecture"
          ],
          [
            "26:53",
            "Processes, memory and storage"
          ],
          [
            "27:47",
            "End users, interfaces and client-server"
          ],
          [
            "29:12",
            "The journey of a query"
          ],
          [
            "29:36",
            "What a PostgreSQL DBA does"
          ],
          [
            "29:57",
            "How to start"
          ],
          [
            "30:20",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome",
            "heading": "Hello, and welcome!",
            "text": "Hi, hello everyone, and welcome! This is the start of our PostgreSQL series. I'm really glad you're here. If you've ever wondered what PostgreSQL is, why so many companies are moving to it, and what a PostgreSQL database administrator actually does, this video is for you. So grab a cup of tea or coffee, because we're going to take our time and explain everything simply, step by step, with lots of everyday examples."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan for today. First, we'll understand what a database is, and why companies went looking for a new one. Then we'll go through their wish list, one item at a time. After that, we'll travel through the history of PostgreSQL, see how it became popular, and look at who supports it, including a company called EDB. Finally, we'll take our first steps into PostgreSQL architecture. Let's begin.",
            "image": "/courses/postgresql/introduction/02.webp"
          },
          {
            "label": "Who this is for",
            "heading": "Freshers, DBAs and developers",
            "text": "Who is this video for? If you're a fresher starting your career in databases, this is a perfect first step. If you're already an Oracle or SQL Server database administrator, and you want to add PostgreSQL to your skills, you'll find plenty of familiar ideas here. And if you're a developer who wants to understand what happens behind the database, welcome too. No prior PostgreSQL knowledge is needed.",
            "caption": "No prior PostgreSQL knowledge needed."
          },
          {
            "label": "First things first",
            "heading": "A database stores organised data",
            "text": "Let's start at the very beginning. What is a database? A database is a place where we keep organised data. Organised means the data has a clear format, like rows and columns in a table, a clear purpose, and a clear meaning. When you look at it, you immediately understand it. You can tell this is a library's list of books, this is a clinic's appointment list, or these are an airline's flight times.",
            "image": "/courses/postgresql/introduction/04.webp",
            "caption": "Clear format, clear purpose, clear meaning."
          },
          {
            "label": "Where data comes from",
            "heading": "From raw data to Extract, Transform, Load",
            "text": "But data doesn't arrive neatly. Imagine an online shop that also has a few high street stores. The stores send their daily sales as spreadsheets, the website sends orders in its own format, and the warehouse keeps stock counts in yet another system. Put it all together, and you get raw data: mixed, messy, and full of duplicates and gaps. An ETL team takes care of this. They extract the useful part, transform it into one clean format, and load it into the database. It's a lot like a postal sorting centre. Thousands of mixed letters come in, they're sorted, and each one is delivered to the right address.",
            "image": "/courses/postgresql/introduction/05.webp",
            "caption": "The useful part is extracted, reshaped and loaded."
          },
          {
            "label": "Database vs DBMS",
            "heading": "The data vs the software",
            "text": "Let's clear up two words that people often mix up. The database is the organised data itself: the tables and the rows inside them. The database management system, or DBMS, is the software that stores that data, protects it, and answers your questions about it. Oracle, SQL Server and PostgreSQL are all database management systems. So when we say PostgreSQL, we mean the software that manages your databases.",
            "caption": "Database = the data. DBMS = the software that manages it."
          },
          {
            "label": "Two kinds of data",
            "heading": "Structured vs unstructured data",
            "text": "Data comes in two broad kinds. Structured data fits neatly into tables, with rows and columns, like customer lists, payments and bookings. Unstructured data looks more like paragraphs, documents, images and logs. Systems such as Hadoop were built to handle huge amounts of unstructured data. Oracle, Microsoft SQL Server and PostgreSQL are relational databases, and they shine with structured data.",
            "image": "/courses/postgresql/introduction/07.webp"
          },
          {
            "label": "Relational databases",
            "heading": "Tables, rows and relationships",
            "text": "Relational database management system, or RDBMS, is the formal name. Data is kept in tables. Each row is one record, like one customer, and each column is one detail, like the name or the city. Tables can be related to each other. A customers table and an orders table are linked by the customer number, so you can ask: show me every order placed by Alex. You ask those questions using a language called SQL.",
            "image": "/courses/postgresql/introduction/08.webp"
          },
          {
            "label": "Try it",
            "heading": "A simple SQL query",
            "text": "Here's what a simple SQL query looks like. In plain English: from the customers table, show me the name and city of every customer who lives in London. Notice that you only describe what you want. You don't tell the database how to find it. Working out the fastest way is the database's job, and later we'll see the part of PostgreSQL that does exactly that.",
            "code": "SELECT name, city FROM customers WHERE city = 'London';",
            "caption": "Ask for what you want; the database works out how."
          },
          {
            "label": "SQL command families",
            "heading": "DDL, DML, DCL, TCL and SELECT",
            "text": "SQL commands come in a few families. Data definition commands, like create, alter and drop, build and change the structure, such as tables. Data manipulation commands, like insert, update and delete, change the rows. Data control commands, grant and revoke, give or take away permissions. Transaction control commands, commit and rollback, confirm or cancel your changes. And select, the most used command of all, reads the data.",
            "caption": "Structure, rows, permissions, transactions, and reading."
          },
          {
            "label": "So many choices",
            "heading": "Hundreds of databases. Why another one?",
            "text": "Now, which database should hold all this data? There are a lot of choices. Oracle, Microsoft SQL Server, MySQL, MongoDB, Db2, and many more. The ranking site DB-Engines tracks more than 400 database systems. Oracle and SQL Server are already very stable, mature products. So it's a fair question: why would anyone need another database?",
            "image": "/courses/postgresql/introduction/11.webp",
            "caption": "DB-Engines tracks more than 400 systems."
          },
          {
            "label": "The problem",
            "heading": "Licences and support cost a fortune",
            "text": "The answer is cost. For years, companies running big commercial databases paid huge amounts of money, every single year, for licences and for support. For a large company, that can mean millions of dollars. Product owners and client teams were frustrated. They were paying a fortune, and they started asking a simple question: is there something just as good, but much cheaper?",
            "image": "/courses/postgresql/introduction/12.webp"
          },
          {
            "label": "The search",
            "heading": "The search for an alternative",
            "text": "So they started searching for an alternative. They tested many products over the years. Some were fast but missing features. Some were cheap but not reliable enough. Before choosing anything, they wrote down exactly what they needed. That list is important, because it explains why PostgreSQL won. Let's go through it, one item at a time.",
            "image": "/courses/postgresql/introduction/13.webp"
          },
          {
            "label": "The wish list",
            "heading": "The wish list, part one",
            "text": "Here's the first half of the wish list. The software should be free, or at least cheap. It should be relational, keeping data in tables. It should handle OLTP, meaning live, day to day transactions. And it should also handle OLAP, meaning analytics on years of history. Let's look at each one.",
            "image": "/courses/postgresql/introduction/14.webp"
          },
          {
            "label": "Wish one",
            "heading": "Free, or at least cheap",
            "text": "Wish number one: free, or at least cheap. Remember, these companies were already spending millions on licences and support. Now they wanted a database that costs nothing to download and use, or very little. That sounds like a lot to ask. Most people assume that anything free must be weaker. As we'll see, that assumption turned out to be wrong.",
            "caption": "No more millions on licences."
          },
          {
            "label": "Wish three: OLTP",
            "heading": "Live transactions: OLTP",
            "text": "Wish number two, relational, we've already seen. Wish number three is support for OLTP, which stands for online transaction processing. These are the live transactions that happen every second. Paying for groceries with a card. Ordering a taxi from an app. Buying a concert ticket online. Each one is small and quick, but there are thousands of them at the same time, and every single one must be correct. If two people try to buy the very last concert ticket, only one of them can get it.",
            "image": "/courses/postgresql/introduction/16.webp"
          },
          {
            "label": "Wish four: OLAP",
            "heading": "Analytics on history: OLAP",
            "text": "Wish number four is OLAP, which stands for online analytical processing. Imagine a supermarket chain with years of sales data. Management wants to know: which products sell more in winter? Which stores are growing? What should we stock up on before the holidays? So someone runs big queries across all that history, and builds a dashboard showing sales by month and by store. Reading history to answer questions like these is called analytics, and the database must handle that too.",
            "image": "/courses/postgresql/introduction/17.webp"
          },
          {
            "label": "Two different jobs",
            "heading": "OLTP and OLAP: both jobs",
            "text": "So the same database should be good at two very different jobs. OLTP means many small, fast transactions that change data, like a payment. OLAP means fewer, but much bigger, queries that read lots of data, like a yearly sales report. Many databases are good at one of these. The companies wanted one that could do both.",
            "image": "/courses/postgresql/introduction/18.webp"
          },
          {
            "label": "All or nothing",
            "heading": "Every transaction is all or nothing",
            "text": "Transactions also need a promise called ACID. Take a bank transfer of $1,000 from Alex to Maria. Two things happen: Alex's balance goes down, and Maria's goes up. Atomic means both happen, or neither does. Consistent means the rules are never broken. Isolated means other people never see a half finished transfer. And durable means once it's confirmed, it stays saved, even if the power goes out a second later. PostgreSQL gives you all four.",
            "image": "/courses/postgresql/introduction/19.webp"
          },
          {
            "label": "The wish list",
            "heading": "The wish list, part two",
            "text": "Now the second half of the wish list. It must be secure. It must offer high availability. It must support disaster recovery. It must allow point in time recovery. And if something goes wrong, someone must be there to help, with support, and even a licence when needed. Again, let's take them one by one.",
            "image": "/courses/postgresql/introduction/20.webp"
          },
          {
            "label": "Security",
            "heading": "Security, even when it's free",
            "text": "First, security. When something is free, people naturally get suspicious. Is my data safe? Can anyone read it? So the expectation was high level security, even from free software. That means users and passwords, roles and permissions to control who can see what, rules about which computers may connect, and encryption for data travelling over the network.",
            "image": "/courses/postgresql/introduction/21.webp"
          },
          {
            "label": "Who may log in",
            "heading": "The first gate: pg_hba.conf",
            "text": "In PostgreSQL, the first security gate is a small configuration file called pg_hba.conf. It decides who may connect, to which database, from which computer, and how they must prove who they are. For example, you can allow the application server to connect with a strong, SCRAM-encrypted password, and refuse everyone else. We'll explore this file properly in the architecture videos.",
            "caption": "Who, to which database, from where, and how."
          },
          {
            "label": "High availability",
            "heading": "Two pilots, one plane",
            "text": "Next, high availability. Let's understand it with an everyday example. A passenger plane always has two pilots: a captain and a co-pilot. Both are fully trained to fly the plane, and the co-pilot follows everything that's happening during the flight. If the captain suddenly falls ill, the co-pilot takes over, and the passengers still land safely. Nobody would want to board a plane that depended on just one person.",
            "image": "/courses/postgresql/introduction/23.webp"
          },
          {
            "label": "High availability",
            "heading": "The standby takes over",
            "text": "Databases work the same way. The main server, often called the primary, or master, handles the work. A standby server keeps an up to date copy of the data. If the main server goes down, the standby takes over its role, and users keep working. That is high availability. The system stays available, even when one server fails.",
            "image": "/courses/postgresql/introduction/24.webp"
          },
          {
            "label": "Replication",
            "heading": "The standby replays every change",
            "text": "How does the standby stay up to date? Through replication. Every change on the main server is first written to the write ahead log. PostgreSQL streams those log records to the standby, which replays them, so its copy stays just a moment behind. In synchronous mode, the main server waits until the standby confirms each commit, so a confirmed transaction is not lost. In asynchronous mode, it doesn't wait, which is faster, but the last few changes could be lost in a crash.",
            "image": "/courses/postgresql/introduction/25.webp"
          },
          {
            "label": "Seen it in an app?",
            "heading": "Please try again, and it works",
            "text": "You may have seen this with an app on your phone. You tap pay, and it says: something went wrong, please try again. A minute later, you try again, and it works. Sometimes, behind the scenes, the main database server failed, and the standby was promoted to take its place. You just waited a moment, and carried on.",
            "image": "/courses/postgresql/introduction/26.webp"
          },
          {
            "label": "Disaster recovery",
            "heading": "Disaster recovery: survive a big loss",
            "text": "Next, disaster recovery. High availability covers one server failing, like the captain falling ill. Disaster recovery covers something much bigger: losing a whole site. For a database, that means an entire data centre going offline, because of a fire, a flood or a long power cut. A copy of the database, usually in another region, must be ready to take over all the data and all the transactions.",
            "image": "/courses/postgresql/introduction/27.webp"
          },
          {
            "label": "Point in time recovery",
            "heading": "One update, no where clause",
            "text": "Next, point in time recovery, one of the most important ideas for a database administrator. Say an online shop takes a full backup every night at midnight. The next day, customers place orders all morning. Then, at 2:15 in the afternoon, someone runs an update without a where clause, and every product's price is set to zero. If you restore last night's backup, the prices come back, but every order placed since midnight is lost.",
            "image": "/courses/postgresql/introduction/28.webp"
          },
          {
            "label": "Point in time recovery",
            "heading": "Recover to one minute before the mistake",
            "text": "So do you have to choose between wrong prices and lost orders? Not if the database supports point in time recovery. The database keeps a record of every change, in files called write ahead logs. You restore the midnight backup, then replay those saved changes, in order, until 2:14, one minute before the mistake. The morning's orders are back, the prices are right, and only the bad update is gone. Backups alone are not enough. Backups plus saved changes are what save you.",
            "caption": "Backup + saved changes, replayed in order."
          },
          {
            "label": "Two kinds of backup",
            "heading": "Logical and physical backups",
            "text": "PostgreSQL offers two kinds of backup. A logical backup, made with pg_dump, saves the SQL needed to rebuild one database. It's portable, and great for moving data between servers or versions. A physical backup, made with pg_basebackup, copies the database files of the whole server. Only physical backups, together with the write ahead logs, give you point in time recovery.",
            "caption": "pg_dump for one database. pg_basebackup for the whole server."
          },
          {
            "label": "Support",
            "heading": "Someone to call for help",
            "text": "And the last wish: support. Even the best database administrators sometimes get stuck on a problem they can't fix alone. So the companies wanted someone to call for help, at a reasonable price. Some also wanted a proper product licence: a company that signs a contract and says, we stand behind this product.",
            "image": "/courses/postgresql/introduction/31.webp"
          },
          {
            "label": "The answer",
            "heading": "PostgreSQL ticks every box",
            "text": "That's quite a wish list. A database that's free, relational, good at transactions and analytics, secure, highly available, with disaster recovery, point in time recovery and support. They were paying millions, and still not getting all of this. Now they wanted it for free! And after a long search, they found one product that matched exactly: PostgreSQL.",
            "image": "/courses/postgresql/introduction/32.webp"
          },
          {
            "label": "Trust takes time",
            "heading": "Trust takes years of testing",
            "text": "But a database doesn't become trusted overnight. Think of a new car model. Before it goes on sale, it goes through crash tests and safety checks, and then years of real driving. Databases earn trust in a similar way. The SQL language itself is an official standard, set by ANSI, the American National Standards Institute, and by ISO. PostgreSQL follows that standard very closely, and it has been tested in real systems for decades.",
            "image": "/courses/postgresql/introduction/33.webp"
          },
          {
            "label": "History",
            "heading": "It starts with Ingres, at Berkeley",
            "text": "So where did PostgreSQL come from? The story starts in the 1970s, at the University of California, Berkeley. A team led by Professor Michael Stonebraker built a relational database called Ingres. It was one of the early relational databases, and several commercial products later grew out of it.",
            "image": "/courses/postgresql/introduction/34.webp"
          },
          {
            "label": "History",
            "heading": "POSTGRES: the one after Ingres",
            "text": "In 1986, Stonebraker started a new project, to go beyond Ingres. He called it POSTGRES, meaning post Ingres: the one that comes after Ingres. The first demo system ran in 1987, and was shown at a conference in 1988. Version one was released to a few outside users in June 1989.",
            "image": "/courses/postgresql/introduction/35.webp"
          },
          {
            "label": "History",
            "heading": "Funded by research grants",
            "text": "The project was funded with research money: from DARPA, the Defense Advanced Research Projects Agency, from the Army Research Office, from the National Science Foundation, and from a company called ESL. Version two came in 1990, and version three in 1991. By the early 1990s, so many people were using it that support took up too much time, and the Berkeley project officially ended with version 4.2.",
            "image": "/courses/postgresql/introduction/36.webp"
          },
          {
            "label": "History",
            "heading": "From Postgres95 to PostgreSQL",
            "text": "But the code didn't die. In 1994, two students, Andrew Yu and Jolly Chen, added the SQL language to it. They released it on the internet as open source, under the name Postgres95. By 1996, that name clearly wouldn't age well, so it was renamed PostgreSQL. The version numbers carried on, so the first release under the new name was version 6.0.",
            "image": "/courses/postgresql/introduction/37.webp"
          },
          {
            "label": "A small tip",
            "heading": "Two names, one database",
            "text": "Here's a small tip. You'll hear two names: PostgreSQL, and Postgres. Both mean the same database. The longer name reminds everyone that it speaks SQL. The shorter name is just easier to say. Many people use both, and so does the project's own documentation.",
            "caption": "PostgreSQL and Postgres mean the same thing."
          },
          {
            "label": "Why an elephant?",
            "heading": "Why an elephant?",
            "text": "You've probably seen the PostgreSQL logo: a blue elephant. The community even gave it a name, Slonik, which means little elephant in Russian. Why an elephant? Elephants are strong, dependable, and famous for never forgetting. That's exactly what you want from a database that looks after your data. So whenever you see that elephant, think: strong, reliable, and never loses what you trust it with.",
            "caption": "Strong, dependable, and never forgets."
          },
          {
            "label": "The licence",
            "heading": "Free to use, change and share",
            "text": "Now, an important point. PostgreSQL is released under its own open source licence, called the PostgreSQL Licence. It's one of the most generous licences around. Anyone can download it, use it, change it, and even build commercial products on top of it, without paying anything, and without having to share their changes. That freedom is a big reason companies feel safe choosing it.",
            "image": "/courses/postgresql/introduction/40.webp"
          },
          {
            "label": "Free, but not zero cost",
            "heading": "Free licence, not zero cost",
            "text": "One small but honest point. Free licence doesn't mean zero cost. You still pay for servers or cloud machines, for storage, and for skilled people to run the database well. And you may choose to pay a company for support. The big saving is the licence itself, which for commercial databases is often the largest bill of all.",
            "caption": "You still pay for servers, people and optional support."
          },
          {
            "label": "The community",
            "heading": "Built by a worldwide community",
            "text": "So who builds it? Not a single company. A worldwide group of volunteers and company engineers, called the PostgreSQL Global Development Group. Everything lives on the community website, postgresql.org. There you'll find free downloads, the complete documentation, release notes and mailing lists. The documentation is excellent, and as a database administrator, you'll be reading it a lot.",
            "image": "/courses/postgresql/introduction/42.webp"
          },
          {
            "label": "How a version is made",
            "heading": "Propose, review, test, release",
            "text": "How does a new version come together? Anyone can propose a change on the developer mailing lists. Proposed patches are reviewed in rounds called commitfests, where experienced developers test and improve them. Only a small group of committers can add code to the main project. Then, in the spring or summer, a beta version is released for testing, and the final version usually arrives in the autumn.",
            "caption": "Mailing lists, commitfests, betas, then an autumn release."
          },
          {
            "label": "The early years",
            "heading": "Free, but nobody trusted it",
            "text": "But here's the twist. Even though it was free, for many years almost nobody used it for serious business. Why? Because data is precious. A company's data can be worth millions. To hand that data to a free product that came out of a university project, you need a lot of confidence and belief. Most companies simply didn't have that trust yet. Still, the developers never lost hope. They kept improving it, release after release.",
            "caption": "Data is precious. Trust had to be earned."
          },
          {
            "label": "Taking a chance",
            "heading": "A small trial: the proof of concept",
            "text": "Then a few brave companies took a calculated risk. They started small, often with a less critical system, like an internal reporting tool. If PostgreSQL worked well, they would save a lot of money. If it didn't, they could simply stay with their existing database. So they tested it with real work. And many of those tests went very well.",
            "image": "/courses/postgresql/introduction/45.webp"
          },
          {
            "label": "Word of mouth",
            "heading": "Word of mouth, then strong growth",
            "text": "Then word of mouth did the rest. Engineers shared their results at conferences and online: it works, it's reliable, and the licence is free. Other teams tried it, and liked it too. By the late 2000s, many companies were tired of rising licence costs and were looking for alternatives. Through the 2010s, PostgreSQL's popularity grew strongly, year after year.",
            "image": "/courses/postgresql/introduction/46.webp"
          },
          {
            "label": "Releases",
            "heading": "A new major version every year",
            "text": "One reason for that trust is the steady release cycle. The PostgreSQL community releases a new major version about once a year, usually in the autumn, with new features. In between, minor releases come out at least once every three months, with bug fixes and security fixes. Each major version is supported for five years. After that, it reaches end of life, and you should upgrade.",
            "image": "/courses/postgresql/introduction/47.webp"
          },
          {
            "label": "Version numbers",
            "heading": "Major version, minor release",
            "text": "Let's read a version number. Take 18.7. 18 is the major version, with new features. Moving from one major version to another is an upgrade, done with a tool like pg_upgrade, or with a dump and restore. 7 is the minor release, with fixes only. Applying a minor release is simple: stop the server, install the new binaries, and start it again. In PostgreSQL, minor releases are how patches are delivered.",
            "image": "/courses/postgresql/introduction/48.webp"
          },
          {
            "label": "Right now",
            "heading": "PostgreSQL 19 is the newest",
            "text": "Right now, as we write this, PostgreSQL 19 is the newest version. It was released this month, in November 2026. Version 14 received its final update this month too, so it has reached the end of its life, and is no longer supported. If you're starting a new project today, choose a recent version, and plan your upgrades ahead.",
            "image": "/courses/postgresql/introduction/49.webp",
            "caption": "From postgresql.org, November 2026."
          },
          {
            "label": "Dedication",
            "heading": "Decades of steady improvement",
            "text": "Think about the dedication behind this. Version 1 came out in 1989. Since then, the community has delivered hundreds of releases, major and minor, fixing bugs, closing security holes and adding new features, year after year, for more than three decades. That consistency is a big part of why PostgreSQL is where it is today.",
            "caption": "Version 1 in 1989. Version 19 in 2026."
          },
          {
            "label": "Recognition",
            "heading": "DBMS of the Year, four times",
            "text": "And the industry noticed. The ranking site DB-Engines picks a database of the year, for the system that gained the most popularity during that year. PostgreSQL won it in 2017, 2018, 2020 and 2023. That's four times.",
            "image": "/courses/postgresql/introduction/51.webp"
          },
          {
            "label": "Size vs growth",
            "heading": "Big vs fast-growing",
            "text": "Here's a simple way to think about it. Picture two coffee shops on the same street. One is big and well known, but every year a few regulars stop coming. The other is small and new, but every year more people discover it. The big one still has more customers, but the small one is growing faster. That's the story of PostgreSQL over the last decade. It's not always the biggest, but it's one of the fastest growing.",
            "image": "/courses/postgresql/introduction/52.webp",
            "caption": "An illustration, not real numbers."
          },
          {
            "label": "Support",
            "heading": "Free software. Who helps?",
            "text": "Now, let's come back to that last wish: support. Once companies started using PostgreSQL, a new doubt came up. It's free software. If something goes badly wrong, and my own database team can't fix it, who will help me? That one question created a whole new business.",
            "image": "/courses/postgresql/introduction/53.webp"
          },
          {
            "label": "Support companies",
            "heading": "Paid support, at a fair price",
            "text": "Many companies started offering PostgreSQL support and consulting, at a reasonable price. Some names you may hear: 2ndQuadrant, which later joined EDB. OpenSCG, whose team joined Amazon Web Services. Fujitsu, Cybertec, Percona, dbi services, and many others around the world. Just like hiring a consultant, you pay for help when you need it, at far lower cost than a commercial database licence.",
            "image": "/courses/postgresql/introduction/54.webp"
          },
          {
            "label": "The big question",
            "heading": "Big companies want someone responsible",
            "text": "Then came a tougher question, often from large, regulated organisations, like insurers, telecom companies and government agencies. Can we really run our most critical systems on PostgreSQL? Technically, yes, absolutely, and many do. But these organisations also want someone who takes responsibility. If the product has a bug, they want a company that says: we are responsible, and we will deliver a fix. The open source community can't sign that kind of contract, because nobody owns the product.",
            "image": "/courses/postgresql/introduction/55.webp"
          },
          {
            "label": "EDB",
            "heading": "EDB: a company behind PostgreSQL",
            "text": "That's the gap that EDB, short for Enterprise DB, filled. EDB is a company built around PostgreSQL. It sells subscriptions with a product licence and round the clock support, plus its own edition, called EDB Postgres Advanced Server. EDB is also one of the biggest contributors to community PostgreSQL, and many of its engineers work on the open source project itself.",
            "image": "/courses/postgresql/introduction/56.webp"
          },
          {
            "label": "Open source vs EDB",
            "heading": "Same heart, different extras",
            "text": "So how is EDB's edition different? Underneath, it's built on PostgreSQL, so the core engine is the same. On top, EDB adds features that make it more compatible with Oracle, such as Oracle style packages and functions, which makes moving from Oracle easier. And it adds tools that make everyday work more user friendly. Let's look at those tools.",
            "caption": "EDB adds Oracle compatibility, tools and support."
          },
          {
            "label": "EDB tools",
            "heading": "EDB tools and free alternatives",
            "text": "EDB offers three well known tools. EFM, the EDB Failover Manager, for high availability. PEM, the Postgres Enterprise Manager, for monitoring and management, a lot like Oracle Enterprise Manager. And backup tools, for fast backups and recovery. The good news is that the open source world has free alternatives for each one. pg_auto_failover, or Patroni, for failover. Nagios, or pgAdmin, for monitoring. And pgBackRest, or Barman, for backups.",
            "image": "/courses/postgresql/introduction/58.webp"
          },
          {
            "label": "Automatic failover",
            "heading": "3 a.m. crash? Automatic failover",
            "text": "Why does automatic failover matter? Suppose the main server crashes at three in the morning, on a Sunday, in the middle of a holiday weekend. Without automation, someone's phone has to wake them up, they have to log in, and promote the standby by hand. Meanwhile, the business is down. With a failover manager, the tool notices the failure and promotes the standby automatically. That's the idea behind EFM, and behind pg_auto_failover in the open source world.",
            "image": "/courses/postgresql/introduction/59.webp"
          },
          {
            "label": "Backups",
            "heading": "Full vs incremental backups",
            "text": "Now, backups. A full backup copies everything, every time. An incremental backup copies only what changed since the last backup, so it's much faster and smaller. For a long time, PostgreSQL itself didn't offer incremental backups, so people used tools like EDB's backup tool, or pgBackRest. Since PostgreSQL 17, the built in pg_basebackup command can take incremental backups too.",
            "image": "/courses/postgresql/introduction/60.webp"
          },
          {
            "label": "Moving from Oracle",
            "heading": "Moving from Oracle to PostgreSQL",
            "text": "EDB also helps with migration from Oracle. Because EDB's edition understands many Oracle features, more of an Oracle database moves over automatically. With community PostgreSQL, tools like ora2pg convert most of the tables, data and code for you, and the rest, often complex PL/SQL packages, has to be rewritten by hand. Either way, plan plenty of time for testing.",
            "image": "/courses/postgresql/introduction/61.webp"
          },
          {
            "label": "Your choice",
            "heading": "Community or EDB? It depends",
            "text": "So which should you choose? If your goal is to save cost, community PostgreSQL, plus free tools, plus a support company when needed, is a very strong choice. If you want one vendor to take full responsibility, need maximum Oracle compatibility, and have the budget, EDB is a good option. Nobody will stop you either way. Just remember: you're not getting a different database. You're getting extras around the same one.",
            "image": "/courses/postgresql/introduction/62.webp"
          },
          {
            "label": "Today",
            "heading": "From doubt to banks and clouds",
            "text": "And that's how PostgreSQL came into the market. It started as a university project, survived years of doubt, and slowly earned trust through word of mouth. Today, banks run on it, and every major cloud, including Amazon, Microsoft and Google, offers PostgreSQL as a managed service. It has become a safe, mainstream choice.",
            "caption": "Banks, telecom, government, startups and every major cloud."
          },
          {
            "label": "PostgreSQL in the cloud",
            "heading": "Managed PostgreSQL in the cloud",
            "text": "In the cloud, you'll often use PostgreSQL as a managed service: Amazon RDS and Aurora, Azure Database for PostgreSQL, or Google Cloud SQL. The cloud provider takes care of the machines, automatic backups, minor patches and standby servers. Does that mean database administrators aren't needed? Not at all. Someone still has to design the database, secure it, tune slow queries, plan upgrades and control costs.",
            "caption": "The cloud runs the machines. A DBA still runs the database."
          },
          {
            "label": "Extensions",
            "heading": "Add new powers with extensions",
            "text": "Another reason for PostgreSQL's popularity is that it can be extended. Extensions add new abilities without changing the core. PostGIS turns PostgreSQL into a powerful map and location database. pg_stat_statements records statistics for every query, which database administrators love for tuning. And there are extensions for scheduling jobs, connecting to other databases, and much more. It's like adding apps to a phone.",
            "image": "/courses/postgresql/introduction/65.webp"
          },
          {
            "label": "Interview tip",
            "heading": "\"Tell us about PostgreSQL\"",
            "text": "A quick interview tip. History questions aren't asked often, but sometimes an interviewer will say: tell us what you know about PostgreSQL. That's your chance. Say that it's a free, open source relational database, born at Berkeley, renamed PostgreSQL in 1996, with yearly major releases and quarterly minor releases, community and EDB editions, and strong features for high availability, replication and point in time recovery.",
            "image": "/courses/postgresql/introduction/66.webp"
          },
          {
            "label": "Coming from Oracle?",
            "heading": "Oracle ideas, PostgreSQL names",
            "text": "If you already know Oracle, here's a quick map to help you. Oracle's redo logs are like PostgreSQL's write ahead log. Data Guard is like streaming replication. RMAN backups are like pg_basebackup, or pgBackRest. Oracle's SQL*Plus is like PSQL. And Oracle Enterprise Manager is like PEM, or pgAdmin. The ideas are familiar. Mostly, the names change.",
            "image": "/courses/postgresql/introduction/67.webp"
          },
          {
            "label": "Next up",
            "heading": "Into the architecture",
            "text": "Now let's move on to the heart of any database: its architecture. If you understand the architecture well, you'll understand almost everything else in PostgreSQL. You'll know what to do, when to do it, how to do it, and why things happen the way they do. So let's start gently."
          },
          {
            "label": "Architecture",
            "heading": "Query in, result set out",
            "text": "What does architecture mean? In general, it's the complete back end flow of a task, from its starting point until it's done. For a database, it's the complete back end flow from the moment you start running a query, until you get the result set back on your screen. Everything that happens in between, that's the architecture.",
            "image": "/courses/postgresql/introduction/69.webp"
          },
          {
            "label": "Why it matters",
            "heading": "Know where it fails, and why",
            "text": "For a developer, knowing the database architecture is nice, but not required. For a database administrator, it's mandatory. Here's why. Say the application suddenly can't connect, and the log says: sorry, too many clients already. You need to know exactly where in the flow it failed, and why. Without that knowledge, you might just restart the server, and hope. It may even work, for a while.",
            "image": "/courses/postgresql/introduction/70.webp"
          },
          {
            "label": "Root cause",
            "heading": "Restart and hope is not a plan",
            "text": "But then the problem comes back the next week. And after any serious outage, the team writes an incident review: what happened, why it happened, how it was fixed, and how we stop it happening again. Restart and hope is not an answer you can write down. Knowing the architecture lets you explain the root cause, fix it properly, and prevent it.",
            "caption": "Explain the cause, the fix and the prevention."
          },
          {
            "label": "An everyday example",
            "heading": "The driver vs the mechanic",
            "text": "Here's an everyday example. Think of a car. As a driver, you start it, drive, and park. You don't need to know how the engine works. But a mechanic must know everything: the engine, the fuel system, the brakes, the electrics, and what every warning light means. A developer is like the driver. A database administrator is like the mechanic.",
            "image": "/courses/postgresql/introduction/72.webp"
          },
          {
            "label": "Main parts",
            "heading": "Processes, memory and storage",
            "text": "There's no single official way to divide PostgreSQL's architecture, but most DBAs learn it in three main parts. First, the processes: the postmaster, one backend process for each connection, and background processes like the checkpointer and the WAL writer. Second, the memory: shared memory, such as shared_buffers, plus private working memory for each process. And third, the storage: the data directory on disk, with the data files and the write ahead log. Running through all three is the path of a query. Let's take our first steps.",
            "image": "/courses/postgresql/introduction/73.webp"
          },
          {
            "label": "One key word",
            "heading": "In the OS, a worker is a process",
            "text": "Before we start, one word you'll hear all the time: process. In an operating system, a worker, something that does a job, is called a process. A thread is a smaller piece inside a process. PostgreSQL is built from processes. Different processes do different jobs, like listening for connections, serving users, or writing data to disk. Keep that word in mind.",
            "image": "/courses/postgresql/introduction/74.webp"
          },
          {
            "label": "End users",
            "heading": "Who are the end users?",
            "text": "The database server runs somewhere, on a machine with its own IP address. The people who use it are called end users. Who are they? Product users, like you, buying something in a shopping app. Developers, who run queries while changing the code. Sometimes database administrators themselves. And application teams, who run application servers and services, written in Java, Python or Node.",
            "image": "/courses/postgresql/introduction/75.webp"
          },
          {
            "label": "Interfaces",
            "heading": "Every user needs an interface",
            "text": "End users never touch the database files directly. Think about getting cash. You don't walk into the bank's vault. You use a cash machine, the bank's app, or the counter. Each one is an interface to your account. Databases are the same. To run a query, every end user needs a client interface that connects to the database server.",
            "image": "/courses/postgresql/introduction/76.webp"
          },
          {
            "label": "Client and server",
            "heading": "The client server model",
            "text": "This is called the client server model. The server is the PostgreSQL program that manages the database files, accepts connections and does the actual work. The client is any program that wants to use the database, like PSQL, pgAdmin, or your banking application. They can run on the same machine, or on different machines far apart, talking to each other over the network.",
            "caption": "Clients ask. The server does the work."
          },
          {
            "label": "Client interfaces",
            "heading": "Three kinds of client interfaces",
            "text": "There are three main kinds of client interfaces. A graphical tool, like pgAdmin, with windows and buttons. A command line tool, like PSQL, where you type commands. And application servers, which run the company's applications and connect on behalf of thousands of users. Whichever you use, the connection arrives at the database server, which by default listens on port 5432.",
            "image": "/courses/postgresql/introduction/78.webp"
          },
          {
            "label": "A preview",
            "heading": "Preview: the journey of a query",
            "text": "Here's a quick preview of what happens next. A process called the postmaster receives your connection, and starts a dedicated backend process just for you. That process checks the rules from pg_hba.conf, to see if your user and your computer are allowed in. Then it parses your query, the planner picks the cheapest plan, the executor runs it, and the result comes back to you. We'll go through each step in detail in the next video.",
            "image": "/courses/postgresql/introduction/79.webp"
          },
          {
            "label": "The job",
            "heading": "What a PostgreSQL DBA does",
            "text": "As a PostgreSQL database administrator, all of this becomes your daily work. Installing and configuring the database. Securing users and access. Taking backups, and restoring them. Setting up replication and failover. Upgrading and patching. And tuning and monitoring for performance, on your own servers or in the cloud. It's a skill set that's in high demand.",
            "image": "/courses/postgresql/introduction/80.webp"
          },
          {
            "label": "How to start",
            "heading": "Practise, break things, fix them",
            "text": "So how do you start learning? Install PostgreSQL on a Linux virtual machine, or even on your laptop. Connect with PSQL, create a database, a few tables and some users, and practise every day. Break things on purpose, and fix them. Take a backup, drop a table, and recover it. And keep the official documentation open. Hands on practice is what turns these ideas into real skill.",
            "caption": "A Linux VM, psql and the official docs are all you need."
          },
          {
            "label": "Recap",
            "heading": "Let's recap",
            "text": "Let's recap. Companies wanted a free, relational database for transactions and analytics, with security, high availability, disaster recovery, point in time recovery and support. PostgreSQL matched every point. It grew from Berkeley's POSTGRES project, became PostgreSQL in 1996, earned trust through word of mouth, and today has both community and EDB editions. And its architecture starts with users, interfaces and processes.",
            "image": "/courses/postgresql/introduction/82.webp"
          }
        ]
      },
      {
        "n": 2,
        "slug": "architecture",
        "youtubeId": "QuKyur7WHF0",
        "uploaded": "2026-11-24T05:11:37Z",
        "seconds": 1231,
        "title": "PostgreSQL Architecture: What Happens When You Run a Query",
        "description": "What really happens when you connect to PostgreSQL and run a query: ports and client tools, the postmaster and backend processes, pg_hba.conf, the five steps of a query, EXPLAIN and statistics, and postgresql.conf.",
        "chapters": [
          [
            "0:00",
            "Welcome and today's plan"
          ],
          [
            "0:46",
            "What architecture means"
          ],
          [
            "1:25",
            "Three parts, and the hotel picture"
          ],
          [
            "2:17",
            "The server: IP address and port 5432"
          ],
          [
            "3:19",
            "End users and client interfaces"
          ],
          [
            "4:04",
            "Connecting with psql"
          ],
          [
            "5:11",
            "The postmaster and backend processes"
          ],
          [
            "6:27",
            "pg_hba.conf: who may connect"
          ],
          [
            "8:39",
            "Can't connect? A four-step checklist"
          ],
          [
            "9:26",
            "The path of a query"
          ],
          [
            "10:14",
            "Step 1: the parser"
          ],
          [
            "10:56",
            "Step 2: the analyzer"
          ],
          [
            "11:19",
            "Step 3: the rewriter"
          ],
          [
            "11:43",
            "Step 4: the planner and EXPLAIN"
          ],
          [
            "12:40",
            "Statistics, and why queries suddenly slow down"
          ],
          [
            "13:52",
            "Step 5: the executor"
          ],
          [
            "14:14",
            "Permissions"
          ],
          [
            "15:16",
            "Myth: the result cache"
          ],
          [
            "15:44",
            "postgresql.conf and ALTER SYSTEM"
          ],
          [
            "16:30",
            "Reload or restart?"
          ],
          [
            "17:44",
            "The data directory"
          ],
          [
            "18:12",
            "The whole journey"
          ],
          [
            "18:37",
            "Coming from Oracle?"
          ],
          [
            "19:09",
            "Interview questions"
          ],
          [
            "19:36",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome back",
            "heading": "What happens when you run a query?",
            "text": "Hi, hello everyone, and welcome back to our PostgreSQL series. In the last video, we saw what PostgreSQL is, why so many companies chose it, where it came from, and who supports it. Today, we'll look at the general architecture of PostgreSQL. In simple words: what really happens, step by step, from the moment you connect and run a query, until the result comes back to your screen."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan. First, the big picture: what architecture means, and why a database administrator must know it. Then, how a client connects: IP addresses, ports and client tools. Next, the gatekeeper: a process called the postmaster, and a file called pg_hba.conf. After that, the steps every query goes through. Then the main settings file, postgresql.conf. And finally, a recap, with some interview questions.",
            "image": "/courses/postgresql/architecture/02.webp"
          },
          {
            "label": "The big picture",
            "heading": "Architecture = the end-to-end flow",
            "text": "So what do we mean by architecture? For a database administrator, architecture means the complete end to end flow. Someone does something with the database, maybe a simple select, maybe a big update. The architecture is everything that happens in the background, from the very first moment of that request, until the work is finished and the answer is sent back.",
            "caption": "From the first click to the last row of the result."
          },
          {
            "label": "Why it matters",
            "heading": "Know the flow, find the failure point",
            "text": "Why does this matter? Because every problem happens at a specific step. A user can't log in. A query is suddenly slow. An application gets an error at two in the morning. If you know the flow, you can ask the right question: did it fail while connecting, while checking permissions, while planning, or while reading the data? Knowing the step is half of the fix.",
            "caption": "Every error comes from one specific step."
          },
          {
            "label": "Three parts",
            "heading": "Today: the general flow",
            "text": "In this series, we'll study the architecture in three parts. Today, the general flow: how a connection is made, and how a query travels through PostgreSQL. In the next video, memory: how PostgreSQL uses memory, like shared_buffers. And after that, the processes that run in the background. Underneath all three is storage, the data directory on disk. This split is a teaching choice, not an official one, but it makes a big topic much easier to learn.",
            "image": "/courses/postgresql/architecture/05.webp"
          },
          {
            "label": "An everyday picture",
            "heading": "Think of a hotel",
            "text": "Let's use an everyday picture to hold it all together. Think of a hotel. You arrive at the front door, and the reception desk greets you. Reception checks the guest list: are you booked, and can you prove who you are? If yes, the hotel gives you a personal butler, who looks after every request you make during your stay. And the whole hotel follows a book of house rules. Keep this hotel in mind. Every part of it has a real name in PostgreSQL, and we'll meet them one by one.",
            "image": "/courses/postgresql/architecture/06.webp"
          },
          {
            "label": "The server",
            "heading": "An address, and a door",
            "text": "First, the hotel building itself: the database server. It's a machine somewhere, maybe in a data centre, maybe in the cloud, and it has an IP address, for example 10.20.30.40. Every program that accepts connections also listens on a port, a numbered door. PostgreSQL's default port is 5432. For comparison, Oracle's listener usually uses 1521, and MySQL uses 3306. You can change the port, but 5432 is what you'll see almost everywhere.",
            "image": "/courses/postgresql/architecture/07.webp"
          },
          {
            "label": "A common surprise",
            "heading": "By default, PostgreSQL only listens on localhost",
            "text": "Here's a detail that surprises many beginners. After a fresh install, PostgreSQL usually listens only on localhost, which means only programs on the same machine can connect. If your application runs on another server, you must change a setting called listen_addresses, and restart PostgreSQL. Until then, remote connections are refused before PostgreSQL even looks at who you are. Remember this. It's one of the most common reasons for the question: why can't I connect?",
            "caption": "Set listen_addresses, then restart, to accept remote connections."
          },
          {
            "label": "End users",
            "heading": "Everyone who sends work to the database",
            "text": "Now, who are the guests? We call them end users. Imagine a food delivery app. The customers ordering dinner are product users. The developers building new features are end users too. So are the database administrators looking after the database, and the application teams who run the app servers. Anyone who sends work to the database is an end user.",
            "image": "/courses/postgresql/architecture/09.webp"
          },
          {
            "label": "Client interfaces",
            "heading": "Nobody walks in without an interface",
            "text": "No end user touches the database files directly. Everyone goes through a client interface. There are three main kinds. Graphical tools, like pgAdmin or DBeaver, with windows and buttons. The command line tool, PSQL, where you type your commands. And applications, written in Java, Python, Node or other languages, which connect through a database driver. Different doors in, but every connection ends up at the same PostgreSQL server.",
            "image": "/courses/postgresql/architecture/10.webp"
          },
          {
            "label": "Try it",
            "heading": "Connecting with psql",
            "text": "Here's what a connection looks like with PSQL. -h gives the host, 10.20.30.40. -p gives the port, 5432. Dash capital U gives the user, Maria. And -d gives the database, shop. pgAdmin and application drivers ask for exactly the same four things, just in a different form.",
            "code": "psql -h 10.20.30.40 -p 5432 -U maria -d shop",
            "caption": "Host, port, user and database: the four basics."
          },
          {
            "label": "The request",
            "heading": "What a connection request carries",
            "text": "So every connection request carries a few key facts. Who is connecting: the user, Maria. Which database she wants: shop. Where she's coming from: her computer's IP address, called the client IP, here 10.20.30.50. And where she's going: the server's address and port. Plus, usually, proof of identity, like a password. PostgreSQL uses these facts to decide whether to let her in.",
            "image": "/courses/postgresql/architecture/12.webp"
          },
          {
            "label": "Client IP",
            "heading": "Through an app server, many users share one client IP",
            "text": "One small but important point about the client IP. When Maria connects from her own laptop, the client IP is her laptop's address. But when thousands of customers use the food delivery app, they don't connect to the database themselves. The application server connects for all of them. So the database sees just one client IP, the app server's, often with one shared database user. Keep that in mind when you read connection logs.",
            "caption": "The app server connects for all of them."
          },
          {
            "label": "The postmaster",
            "heading": "One backend process per connection",
            "text": "Now the request reaches the server. Waiting at the door is the reception desk of our hotel: a process called the postmaster. It's the first PostgreSQL process that starts, and it listens on the port for new connections. When a connection request arrives, the postmaster starts a brand new process, just for that connection, called a backend process. Maria gets one backend. Leo gets another. The app server gets one for each of its connections. This is called the process per user model.",
            "image": "/courses/postgresql/architecture/14.webp"
          },
          {
            "label": "Your personal butler",
            "heading": "The backend handles everything for your session",
            "text": "That backend process is your personal butler. From now on, it does everything for your session. It checks who you are, it reads your queries, plans them, runs them, and sends the results back. The postmaster goes straight back to the door, waiting for the next guest. One small correction to something you may read online: it's the new backend process, not the postmaster itself, that checks the guest list. The postmaster just opens the door and hands you over.",
            "caption": "Authentication, parsing, planning and running your queries."
          },
          {
            "label": "Try it",
            "heading": "Seeing backends on Linux",
            "text": "You can actually see these backend processes on a Linux server. Run ps, and look for postgres. Each backend shows up as its own line, with the user name, the database, the client IP and port, and what it's doing right now. Here, Maria is connected to the shop database from 10.20.30.50, and she's idle, waiting to type her next query. For a database administrator, this is a very handy view.",
            "code": "postgres: maria shop 10.20.30.50(52344) idle",
            "caption": "One line per connection in the ps output."
          },
          {
            "label": "The guest list",
            "heading": "pg_hba.conf: who may connect",
            "text": "Now the guest list. The backend checks a file called pg_hba.conf. HBA stands for host based authentication. Each line says: this type of connection, to this database, by this user, from this address, must prove itself in this way. Look at the second line: Maria may connect to the shop database, only from 10.20.30.50, using a password with a method called scram. The last line rejects everyone else.",
            "image": "/courses/postgresql/architecture/17.webp"
          },
          {
            "label": "First match wins",
            "heading": "The first matching line decides",
            "text": "Here's the rule that catches people out. PostgreSQL reads the file from top to bottom, and uses the first line that matches the connection type, database, user and address. There's no second chance. If that line's check fails, PostgreSQL doesn't try the lines below it. And if no line matches at all, the connection is refused. So the order of the lines really matters. Put the specific rules first, and the general ones last.",
            "caption": "No match, or a failed check, means no entry."
          },
          {
            "label": "Try it",
            "heading": "When there's no matching line",
            "text": "This is the error you'll see when no line matches. In plain words: Maria tried to connect from a different computer, and the guest list has no line for her from that address. The message tells you exactly which host, user and database to check.",
            "code": "FATAL:  no pg_hba.conf entry for host \"10.20.30.77\", user \"maria\", database \"shop\"",
            "caption": "The guest list has no line for this connection."
          },
          {
            "label": "Ways to prove identity",
            "heading": "Use scram-sha-256 for passwords",
            "text": "The last column, the method, says how users must prove who they are. For passwords, the recommended method is scram-sha-256. The older md5 method is deprecated, and will be removed in a future release. Peer is common for local connections on Linux: if you're logged in as the Linux user postgres, you connect as the database user postgres. And trust lets anyone in with no password at all, so avoid it, except on a test machine that only you can reach.",
            "caption": "md5 is deprecated; trust lets anyone in."
          },
          {
            "label": "In real companies",
            "heading": "Change the file, then reload",
            "text": "In a real company, users can't add themselves to this file. A developer or application team raises a request, and the database administrator team adds the right line, for the right user, database and address. After editing the file, you don't need a restart. You tell PostgreSQL to reload its configuration, with pg_ctl reload, or with the SQL function pg_reload_conf(). And before reloading, a view called pg_hba_file_rules shows how PostgreSQL reads each line, which helps you catch mistakes early.",
            "caption": "pg_ctl reload or SELECT pg_reload_conf();"
          },
          {
            "label": "Can't connect?",
            "heading": "Four checks, in order",
            "text": "Let's turn this into a simple checklist for connection problems. One: is PostgreSQL listening on the right address and port? Two: can the client reach the server at all, or is a firewall blocking the way? Three: is there a pg_hba.conf line that allows this user, database and address? And four: is the user name and password correct, for the method in that line? Check them in this order, and most connection problems are solved in minutes.",
            "image": "/courses/postgresql/architecture/22.webp"
          },
          {
            "label": "One more limit",
            "heading": "max_connections: how many guests at once",
            "text": "One more limit at the door. A setting called max_connections decides how many sessions can be connected at the same time. The default is usually 100. When every slot is taken, new users get the error: sorry, too many clients already. Remember that from the first video? Now you know where it comes from. Usually, the fix is a connection pooler, rather than just raising the number, but we'll talk about that later in the series.",
            "caption": "The default is usually 100."
          },
          {
            "label": "The path of a query",
            "heading": "Five steps inside the backend",
            "text": "Maria is in. Now she runs a query. Inside her backend process, every query passes through five main steps. The parser checks the grammar. The analyzer checks that the tables and columns really exist. The rewriter expands views and rules. The planner works out the cheapest way to get the answer. And the executor actually does the work, and sends back the rows. This is based on a chapter in the official documentation called the path of a query. Let's follow one query through all five.",
            "image": "/courses/postgresql/architecture/24.webp"
          },
          {
            "label": "Try it",
            "heading": "Maria's query",
            "text": "Here's Maria's query. In plain English: show me the order numbers and amounts for customer number 42. It looks simple. But behind the scenes, PostgreSQL does quite a lot of thinking before it reads a single row.",
            "code": "SELECT order_id, total FROM orders WHERE customer_id = 42;",
            "caption": "We'll follow this one query through every step."
          },
          {
            "label": "Step 1: the parser",
            "heading": "Is the grammar right?",
            "text": "Step one, the parser. It reads the query as plain text, and checks only the grammar. Are the keywords spelled correctly? Are they in the right order? Are the brackets and commas where they should be? Think of a spell checker reading a letter before it's posted. At this stage, PostgreSQL doesn't even look at your tables. It only checks that the sentence is valid SQL. If it is, the parser builds a tree that describes the query.",
            "caption": "Spelling and structure only, no table lookups yet."
          },
          {
            "label": "Try it",
            "heading": "A typo stops it at step 1",
            "text": "If you make a typo, this is where it stops. Suppose Maria types FORM instead of FROM. The parser replies: ERROR: syntax error at or near \"FORM\". Notice that PostgreSQL even points to the word where it got confused. Whenever you see syntax error, you know the query never got past step one.",
            "code": "ERROR:  syntax error at or near \"FORM\"",
            "caption": "Someone typed FORM instead of FROM."
          },
          {
            "label": "Step 2: the analyzer",
            "heading": "Do these tables and columns exist?",
            "text": "Step two, the analyzer. The official documentation calls it the transformation process. Now PostgreSQL looks up the names in its system catalog. Is there really a table called orders? Does it have columns called order_id, total and customer_id? What are their data types? If Maria had typed \"order\", without the s, she would get: ERROR: relation \"order\" does not exist. The grammar was fine, but the table wasn't there.",
            "caption": "Now PostgreSQL looks things up in its catalog."
          },
          {
            "label": "Step 3: the rewriter",
            "heading": "Views are expanded into real tables",
            "text": "Step three, the rewriter. This step matters mostly when you use views. A view is a saved query with a short name. Say a team creates a view called big_orders, which means: orders with a total above $500. When someone selects from big_orders, the rewriter swaps the short name for the real query underneath, so PostgreSQL works on the actual tables. For Maria's simple query, there's nothing to rewrite, and it passes straight through.",
            "caption": "A view is a saved query with a short name."
          },
          {
            "label": "Step 4: the planner",
            "heading": "Many ways to the answer, pick the cheapest",
            "text": "Step four, the planner, also called the optimizer. This is the brain of the whole process. There's usually more than one way to get the answer. Think of finding one book in a huge library. You could walk past every shelf, checking every book. Or, you could look it up in the catalogue, and go straight to aisle B, shelf seven. In PostgreSQL, walking every shelf is a sequential scan. Using the catalogue is an index scan. The planner estimates the cost of each way, and picks the cheapest.",
            "image": "/courses/postgresql/architecture/30.webp"
          },
          {
            "label": "Try it",
            "heading": "EXPLAIN shows the plan",
            "text": "You can see the planner's choice yourself. Put the word EXPLAIN in front of any query. PostgreSQL doesn't run it. Instead, it shows the plan it would use. Here, it chose an index scan on the customer_id index, and it estimates about 11 rows. The cost numbers are not seconds. They're relative units the planner uses to compare one plan with another. EXPLAIN is one of the most useful tools a database administrator has, and we'll use it a lot later in the series.",
            "code": "Index Scan using orders_customer_id_idx on orders (cost=0.43..12.50 rows=11 width=14)",
            "caption": "Simplified EXPLAIN output for Maria's query."
          },
          {
            "label": "Statistics",
            "heading": "The planner relies on statistics",
            "text": "But how does the planner know that customer 42 has about 11 orders? It uses statistics: facts about each table, collected in advance. How many rows there are, and how much space the table takes on disk. Which values appear most often. How many distinct values a column has, and how many are empty. These statistics are gathered by a command called ANALYZE, and automatically by a background process called autovacuum.",
            "image": "/courses/postgresql/architecture/32.webp"
          },
          {
            "label": "Out of date?",
            "heading": "Old statistics, wrong plan",
            "text": "Now, what if the statistics are out of date? Imagine using a sat nav with a map from five years ago. It confidently sends you down a road that's been closed for years, while a brand new road sits right next to it. The sat nav isn't stupid. It's just working with old information. The planner is exactly the same. Give it wrong numbers, and it makes a wrong plan.",
            "image": "/courses/postgresql/architecture/33.webp"
          },
          {
            "label": "A real example",
            "heading": "Analysed at 100 rows, now 5 million",
            "text": "Here's how that looks in real life. A new table is analysed when it has just 100 rows. Then a big data load adds 5 million rows, before the statistics are updated. The planner may still think the table is tiny, and choose a plan that's fine for 100 rows, but terribly slow for 5 million. The query that took milliseconds yesterday now takes minutes. The fix is often simple: run ANALYZE on the table, and make sure autovacuum is working properly.",
            "caption": "Fix: run ANALYZE, and keep autovacuum healthy."
          },
          {
            "label": "Step 5: the executor",
            "heading": "The executor does the real work",
            "text": "Step five, the executor. It takes the chosen plan and follows it, step by step. It reads the table and index pages it needs. If those pages are already in memory, that's fast. If not, it reads them from disk. Then it filters the rows, sorts them or joins them with other tables if the plan says so, and finally sends the rows back over the connection to Maria.",
            "image": "/courses/postgresql/architecture/35.webp"
          },
          {
            "label": "Permissions",
            "heading": "No privilege, no data",
            "text": "Getting in through the door doesn't mean you can read everything. Before any data is read, PostgreSQL checks that the user has the right privilege on every table in the query. Maria may be allowed to connect to the shop database, but if nobody granted her select on the orders table, the query stops right there. Connecting and reading are two separate permissions.",
            "caption": "Checked before a single row is read."
          },
          {
            "label": "Try it",
            "heading": "When the privilege is missing",
            "text": "And this is the message she gets: ERROR: permission denied for table orders. Notice the difference from the earlier error. The pg_hba.conf error said FATAL, and happened at the door, before she got in. This one says ERROR, and happens later, inside her session, for one specific table. Reading the first word of the message already tells you which part of the architecture to look at.",
            "code": "ERROR:  permission denied for table orders",
            "caption": "Connected fine, but no SELECT privilege on this table."
          },
          {
            "label": "The result",
            "heading": "Rows go back to where you asked",
            "text": "Finally, the rows travel back to wherever the query came from. In PSQL, you see a neat table printed on your screen. In pgAdmin, the results appear in a grid. In an application, the driver hands the rows to the code, which might show Maria's past orders on a web page. Same server, same five steps, different ways of showing the answer.",
            "caption": "psql prints a table; an app receives a result set."
          },
          {
            "label": "A common myth",
            "heading": "PostgreSQL has no result cache",
            "text": "Let's clear up a common myth. You may hear that PostgreSQL keeps a cache of finished query results, and that's why the second run is faster. That's not true. PostgreSQL doesn't store query results for reuse. The second run is often faster for a different reason: the table and index pages it needs are already in memory, in PostgreSQL's shared_buffers and in the operating system's cache, so less is read from disk. We'll look at shared_buffers properly in the next video.",
            "caption": "Repeat runs are faster because the data is already in memory."
          },
          {
            "label": "The house rules",
            "heading": "postgresql.conf: the house rules",
            "text": "Now, the house rules. Every step we've seen uses resources: memory, processor time, disk, and connections. How much of each is allowed is controlled by settings, and the main place for them is a file called postgresql.conf. It holds hundreds of settings, each listed with its default value, and many with a short comment explaining what it does. Port, listen_addresses, max_connections, shared_buffers and logging are all set here.",
            "image": "/courses/postgresql/architecture/40.webp"
          },
          {
            "label": "ALTER SYSTEM",
            "heading": "postgresql.auto.conf overrides postgresql.conf",
            "text": "There's a second file next to it, called postgresql.auto.conf. You don't edit this one by hand. It's written for you when you use the SQL command ALTER SYSTEM. For example, ALTER SYSTEM SET work_mem = '64MB'. If the same setting appears in both files, the auto file wins. So when a setting doesn't behave as you expect, always check both.",
            "caption": "Written by ALTER SYSTEM; don't edit it by hand."
          },
          {
            "label": "Reload or restart?",
            "heading": "Some settings need a restart",
            "text": "Here's something every database administrator must know: not every change takes effect the same way. Many settings only need a reload, which is instant, and doesn't disconnect anyone. But some can only be changed when the server starts, like port, listen_addresses, max_connections and shared_buffers. For those, you need a restart, which means planning downtime. Changing a restart setting and only reloading is a classic mistake: the file says one thing, but the server is still using the old value.",
            "caption": "port, listen_addresses, max_connections, shared_buffers and more."
          },
          {
            "label": "Try it",
            "heading": "Checking a setting",
            "text": "How do you know which kind a setting is? Ask the view called pg_settings. It shows each setting's current value, and a column called context. If the context says postmaster, the setting needs a restart. If it says sighup, a reload is enough. And if it says user, each user can even change it for their own session. Two quick commands also help: SHOW config_file and SHOW hba_file, tell you exactly where the files are.",
            "code": "SELECT name, setting, context FROM pg_settings WHERE name IN ('max_connections', 'work_mem');",
            "caption": "context = postmaster means a restart is needed."
          },
          {
            "label": "Finer control",
            "heading": "Settings per database, per user, per session",
            "text": "Settings don't have to be the same for everyone. With ALTER DATABASE, you can give one database its own value. With ALTER ROLE, you can give one user a different value, for example more memory for the reporting user who runs big queries. And with SET, a user can change some settings just for their current session. The house rules have a general rule, plus special rules for particular guests.",
            "caption": "ALTER DATABASE, ALTER ROLE and SET."
          },
          {
            "label": "The data directory",
            "heading": "Where it all lives",
            "text": "So where do all these files live? Usually, in the data directory. That's the folder where PostgreSQL keeps everything: the configuration files we just discussed, the actual table and index files, and the write ahead log. The exact path depends on how PostgreSQL was installed. On some Linux systems, the configuration files are kept in a separate folder. When in doubt, connect and run: SHOW data_directory. We'll explore this folder in detail later in the series.",
            "image": "/courses/postgresql/architecture/45.webp"
          },
          {
            "label": "The whole journey",
            "heading": "From click to result",
            "text": "Let's put the whole journey together. Maria's client sends a connection request to the server's address and port. The postmaster starts a backend process just for her. The backend checks pg_hba.conf, and her password. Then, for each query, the backend parses and analyzes it, rewrites it if needed, plans the cheapest route, and executes it, sending the rows back. And through every step, the settings in postgresql.conf set the limits.",
            "image": "/courses/postgresql/architecture/46.webp"
          },
          {
            "label": "Coming from Oracle?",
            "heading": "Familiar ideas, new names",
            "text": "If you already know Oracle, here's a quick map. The postmaster does the job of the Oracle listener, waiting on a port for new connections. A backend process is like an Oracle dedicated server process: one per session. pg_hba.conf is a bit like valid node checking in sqlnet.ora, combined with how users authenticate. postgresql.conf plays the role of the spfile. And one difference: Oracle has a result cache, PostgreSQL doesn't. These aren't exact twins, but they help you find your feet.",
            "image": "/courses/postgresql/architecture/47.webp"
          },
          {
            "label": "Interview questions",
            "heading": "Questions you can now answer",
            "text": "You can now answer some very common interview questions. What happens when you run a query in PostgreSQL? What's the difference between the postmaster and a backend process? What is pg_hba.conf, and how are its lines matched? What's the difference between a reload and a restart? Why might a query suddenly become slow? And how do you see the plan for a query? Try answering each one out loud, in your own words. If you can, you really understand today's video.",
            "caption": "Postmaster vs backend · pg_hba.conf · reload vs restart · EXPLAIN"
          },
          {
            "label": "Recap",
            "heading": "Connect, check, parse, plan, execute",
            "text": "Let's recap. Every client reaches the server through an interface, on an IP address and a port, usually 5432. The postmaster starts one backend process per connection. The backend checks pg_hba.conf, where the first matching line decides. Every query is parsed, analyzed, rewritten, planned using statistics, and executed. There's no result cache, but data already in memory makes repeat runs faster. And postgresql.conf, plus the auto file, control the resources, with some settings needing a restart.",
            "caption": "And postgresql.conf sets the limits for every step."
          }
        ]
      },
      {
        "n": 3,
        "slug": "memory",
        "guide": [
          "/guides/postgresql-work-mem/",
          "Guide: how to set work_mem safely"
        ],
        "youtubeId": "-ONEyXqA7M0",
        "uploaded": "2026-11-25T10:57:56Z",
        "seconds": 811,
        "title": "PostgreSQL Memory: shared_buffers, work_mem and More",
        "description": "How PostgreSQL uses memory and how to size it safely: shared vs private memory, shared_buffers, wal_buffers, work_mem and why it multiplies, maintenance_work_mem, temp_buffers, effective_cache_size, and a worked example for a 32 GB server.",
        "chapters": [
          [
            "0:00",
            "Welcome and today's plan"
          ],
          [
            "0:44",
            "Why memory matters"
          ],
          [
            "1:07",
            "Shared vs private memory"
          ],
          [
            "1:56",
            "shared_buffers: the data cache"
          ],
          [
            "2:47",
            "Why repeat queries are faster"
          ],
          [
            "3:28",
            "How big should shared_buffers be?"
          ],
          [
            "4:42",
            "wal_buffers"
          ],
          [
            "5:38",
            "Transaction status caches"
          ],
          [
            "6:07",
            "Private memory per backend"
          ],
          [
            "6:31",
            "work_mem: sorting and hashing"
          ],
          [
            "7:22",
            "Spotting spills with EXPLAIN ANALYZE"
          ],
          [
            "7:44",
            "Why work_mem multiplies"
          ],
          [
            "8:09",
            "work_mem per database, user or session"
          ],
          [
            "8:33",
            "maintenance_work_mem and autovacuum_work_mem"
          ],
          [
            "9:25",
            "temp_buffers"
          ],
          [
            "9:48",
            "effective_cache_size"
          ],
          [
            "10:14",
            "Restart or reload?"
          ],
          [
            "10:37",
            "Worked example: a 32 GB server"
          ],
          [
            "11:06",
            "Measuring the results"
          ],
          [
            "11:27",
            "Coming from Oracle?"
          ],
          [
            "11:51",
            "Four myths busted"
          ],
          [
            "12:15",
            "Interview questions"
          ],
          [
            "12:37",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome back",
            "heading": "How PostgreSQL uses memory",
            "text": "Hi, hello everyone, and welcome back to our PostgreSQL series. In the last video, we saw the general architecture: how a client connects, how pg_hba.conf decides who gets in, and the steps every query goes through. Today, we'll look at memory. Where PostgreSQL keeps data while it works, which settings control it, and how to size them without crashing your server."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan. First, why memory matters so much for a database. Then the shared memory that every process uses, mainly shared_buffers and wal_buffers. Then the private memory each process gets, like work_mem. After that, a setting that sounds like memory but isn't really, effective_cache_size. Then a worked sizing example for a real server. And finally, a recap with interview questions.",
            "image": "/courses/postgresql/memory/02.webp"
          },
          {
            "label": "Why memory?",
            "heading": "Memory is fast, disk is slow",
            "text": "Why does memory matter so much? Think of a chef in a busy kitchen. The countertop is right at hand, so anything on it can be grabbed in a second. The storeroom holds everything, but every trip there takes time. Memory is the countertop: tiny compared to disk, but enormously faster. Disk is the storeroom. A well tuned database keeps the data it uses most on the countertop, and walks to the storeroom as rarely as possible.",
            "image": "/courses/postgresql/memory/03.webp"
          },
          {
            "label": "The big picture",
            "heading": "Shared memory, private memory, and the OS cache",
            "text": "Let's look at a server with 32 GB of memory. PostgreSQL uses two kinds. Shared memory is one big area that every PostgreSQL process can see and use together. Private memory belongs to one process only, for its own work, like sorting. And underneath, the operating system keeps its own file cache, which PostgreSQL also relies on. Keep this map in mind. Every setting today lives in one of these boxes.",
            "image": "/courses/postgresql/memory/04.webp"
          },
          {
            "label": "Shared vs private",
            "heading": "Shared memory is set at startup",
            "text": "There's one key difference between them. Shared memory is reserved once, when PostgreSQL starts, and it stays the same size until the next restart. Private memory is different. A backend takes it only when a query actually needs it, for example to sort some rows, and gives it back when that work is finished. That's why changing shared memory needs a restart, while most private memory settings can be changed on the fly.",
            "caption": "Private memory is taken when needed, then released."
          },
          {
            "label": "shared_buffers",
            "heading": "The shared countertop",
            "text": "The biggest part of shared memory is shared_buffers. This is PostgreSQL's own data cache. Tables and indexes are stored on disk in pages of 8 KB each. When a backend needs a page, it first looks in shared_buffers. If the page is there, great, no disk read needed. If not, it reads the page from disk into shared_buffers, and then uses it. And because the area is shared, once Maria's query has loaded a page, Leo's query can use it too.",
            "image": "/courses/postgresql/memory/06.webp"
          },
          {
            "label": "Changes happen in memory",
            "heading": "Changed pages become dirty",
            "text": "shared_buffers aren't only for reading. When you insert, update or delete, PostgreSQL changes the page in shared_buffers, not directly on disk. A page that has been changed in memory, but not yet written to disk, is called a dirty page. Writing dirty pages to the data files happens later, in the background, by processes we'll meet in the next video. So shared_buffers are used by every normal query, not just by PostgreSQL's internal work.",
            "caption": "They're written to disk later, by background processes."
          },
          {
            "label": "Remember this?",
            "heading": "Why the second run is faster",
            "text": "Remember the myth from the last video? People say PostgreSQL caches query results, because the second run of a query is faster. Now you can see the real reason. The first run read the table's pages from disk into shared_buffers. The second run finds those same pages already in memory, so it skips the slow trip to the storeroom.",
            "caption": "The pages are already on the countertop."
          },
          {
            "label": "Default and limits",
            "heading": "Default 128 MB, needs a restart",
            "text": "The default for shared_buffers is 128 MB. That's deliberately small, so PostgreSQL can start on almost any machine. Technically, the minimum is just 128 kilobytes, but nobody runs a real system like that. On any production server, you'll want much more. And because shared_buffers are shared memory, a new value only takes effect after a restart.",
            "caption": "The minimum is 128 kilobytes, but that's only for tiny test systems."
          },
          {
            "label": "How big?",
            "heading": "Start at 25% of memory",
            "text": "So how big should it be? The official documentation gives a clear starting point. On a dedicated database server with at least 1 GB of memory, start with 25% of the total. So a 32 GB server starts with 8 GB. Some workloads benefit from more, but the documentation says that going above 40% is unlikely to help, because PostgreSQL also relies on the operating system's own cache.",
            "image": "/courses/postgresql/memory/10.webp"
          },
          {
            "label": "Don't be greedy",
            "heading": "Bigger isn't always better",
            "text": "Why not just give shared_buffers most of the memory? Because the rest has important jobs. Every connection needs private memory. The operating system needs memory to run, and its file cache helps PostgreSQL too. If you take too much, the server can start swapping, which is very slow, or even kill processes when it runs out of memory. And one more tip from the documentation: a much bigger shared_buffers usually needs a bigger max_wal_size as well, to spread out the writing.",
            "caption": "The rest of memory has important jobs too."
          },
          {
            "label": "Try it",
            "heading": "Checking and changing it",
            "text": "Checking the current value is easy: SHOW shared_buffers. To change it, you can edit postgresql.conf, or use ALTER SYSTEM SET shared_buffers = '8GB'. Remember from the last video, ALTER SYSTEM writes into the auto conf file. Either way, plan a restart, and after it, run SHOW shared_buffers again to confirm the new value is really in use.",
            "code": "SHOW shared_buffers;\nALTER SYSTEM SET shared_buffers = '8GB';",
            "caption": "Then plan a restart: the new value applies only after it."
          },
          {
            "label": "wal_buffers",
            "heading": "The change log, in memory",
            "text": "The second part of shared memory is wal_buffers. Before PostgreSQL changes any data, it first writes a short record of that change, called a WAL record, into the write ahead log. wal_buffers are where those records wait in memory, before they're written to the WAL files in the pg_wal folder on disk. When a transaction commits, its WAL records are written to disk, so the change is safe even if the server crashes a second later. We'll follow that journey step by step in the next video.",
            "image": "/courses/postgresql/memory/13.webp"
          },
          {
            "label": "Sizing wal_buffers",
            "heading": "Leave it on automatic",
            "text": "How big are wal_buffers? The default value is -1, which means automatic. PostgreSQL uses 1/32 of shared_buffers, but never less than 64 KB, and never more than the size of one WAL file, normally 16 MB. You may hear that 32 GB of shared_buffers gives 1 GB of wal_buffers. That's not right. Because of the cap, it gives 16 MB. For most servers, automatic is exactly what you want.",
            "caption": "-1 means 1/32 of shared_buffers, capped at 16 MB."
          },
          {
            "label": "More shared areas",
            "heading": "Small caches for transaction status",
            "text": "Shared memory also holds some smaller caches. One important one keeps the status of recent transactions: did transaction number 1,000 commit, or was it rolled back? On disk, this lives in a folder called pg_xact, and older material calls it the commit log, or CLOG. These are separate areas, not slices of wal_buffers, and in recent versions PostgreSQL sizes them automatically from shared_buffers. So as a beginner, you rarely need to touch them.",
            "caption": "PostgreSQL sizes them automatically from shared_buffers."
          },
          {
            "label": "Private memory",
            "heading": "Each backend has its own memory",
            "text": "Now, private memory. Remember, each connection has its own backend process. Each backend can use its own memory for its own work. Three settings control the main parts. work_mem, for sorting and hashing during queries. maintenance_work_mem, for big jobs like vacuum and building indexes. And temp_buffers, for temporary tables. None of this is reserved in advance. It's used only when needed, and released when the work is done.",
            "image": "/courses/postgresql/memory/16.webp"
          },
          {
            "label": "work_mem",
            "heading": "Room to sort and hash",
            "text": "work_mem is the amount of memory one sort or hash step can use before it has to spill to disk. Imagine sorting a pile of exam papers. If they fit on your desk, it's quick. If the pile is too big, you start spreading papers on the floor, sorting in batches, and merging them back. It still works, but it's much slower. When a sort doesn't fit in work_mem, PostgreSQL writes the extra to temporary files on disk. The default is 4 MB, and hash steps may use twice that.",
            "image": "/courses/postgresql/memory/17.webp"
          },
          {
            "label": "Who uses it?",
            "heading": "ORDER BY, GROUP BY, DISTINCT, joins",
            "text": "Which queries use work_mem? Not every query. Only the steps that sort or hash. For example, ORDER BY, GROUP BY, DISTINCT, some joins, and building hash tables for set operations. A simple lookup of one row by its primary key uses almost none. And one query can have several of these steps at once, each with its own work_mem allowance. That detail is very important, as we'll see in a moment.",
            "caption": "Not every query: only steps that sort or hash."
          },
          {
            "label": "Try it",
            "heading": "Spotting a spill with EXPLAIN ANALYZE",
            "text": "How do you know if a sort spilled to disk? Run the query with EXPLAIN ANALYZE, and look at the sort line. If it says \"external merge  Disk: 51200kB\", the sort didn't fit in work_mem, and used about 50 MB on disk. If it fit, you'd see \"quicksort  Memory\" instead. You can also set log_temp_files, so PostgreSQL logs every temporary file above a size you choose.",
            "code": "Sort Method: external merge  Disk: 51200kB",
            "caption": "In memory it would say: Sort Method: quicksort  Memory: ..."
          },
          {
            "label": "The danger",
            "heading": "work_mem multiplies",
            "text": "Now the danger. work_mem is not a limit per server, or even per connection. It's per sort or hash step. Imagine 200 connections, each running a query with two sorts, and work_mem set to 64 MB. That's up to 25 GB, on a 32 GB server that already gave 8 GB to shared_buffers. The result could be heavy swapping, or the operating system killing processes. That's why a large server wide work_mem is risky.",
            "image": "/courses/postgresql/memory/20.webp"
          },
          {
            "label": "Be specific",
            "heading": "Give more only where it's needed",
            "text": "The good news is, you don't have to choose one value for everyone. Keep the server wide default small. Then give more where it's needed. With ALTER DATABASE, an analytics database can get 64 MB. With ALTER ROLE, the reporting user who runs big monthly reports can get 256 MB. And with set, one session can get more for one heavy query, just for as long as that session lasts. The most specific level wins.",
            "image": "/courses/postgresql/memory/21.webp"
          },
          {
            "label": "maintenance_work_mem",
            "heading": "Memory for the big jobs",
            "text": "Next, maintenance_work_mem. This is used by maintenance jobs: VACUUM, CREATE INDEX, adding a foreign key, and rebuilding indexes when you restore a dump. The default is 64 MB. Because only a few of these jobs run at the same time, it's safe to set it much higher than work_mem, for example 1 GB on a big server. A bigger value can make index builds and vacuum noticeably faster. You can also raise it just for your session, right before building a large index.",
            "image": "/courses/postgresql/memory/22.webp"
          },
          {
            "label": "autovacuum_work_mem",
            "heading": "-1 means same as maintenance_work_mem",
            "text": "There's a related setting called autovacuum_work_mem. Autovacuum is PostgreSQL's automatic cleaner, and it's switched on by default. We'll see it properly in the next video. Its default value is -1, which doesn't mean unlimited. It means: use the same value as maintenance_work_mem. Be careful though. Several autovacuum workers can run at once, three by default, and each one can use this much memory.",
            "caption": "Each autovacuum worker can use this much."
          },
          {
            "label": "temp_buffers",
            "heading": "Only for temporary tables",
            "text": "Next, temp_buffers. These are used only for temporary tables, tables that exist just for your session, and disappear when you log out. Each session can use up to 8 MB by default. Here's a common misunderstanding: temp_buffers are not used for big sorts, or for subquery results. When a sort or hash doesn't fit in work_mem, it spills to temporary files on disk, not to temp_buffers.",
            "image": "/courses/postgresql/memory/24.webp"
          },
          {
            "label": "effective_cache_size",
            "heading": "A hint, not memory",
            "text": "Now a setting that confuses many people: effective_cache_size. It sounds like memory, but PostgreSQL never allocates it. It's just a hint for the planner: roughly how much data is likely to be cached already, in shared_buffers plus the operating system's cache. A higher value makes index scans look cheaper, because the planner expects more of the index to be in memory. The default is 4 GB, and a common setting is about three quarters of the server's memory.",
            "image": "/courses/postgresql/memory/25.webp"
          },
          {
            "label": "Restart or reload?",
            "heading": "Know which settings need a restart",
            "text": "Which of today's settings need a restart? shared_buffers and wal_buffers are shared memory, so they need a restart. Their context in pg_settings says postmaster. Auto vacuum work_mem needs only a reload. And work_mem, maintenance_work_mem and effective_cache_size can be changed with a reload, or even with SET inside a single session. Always check the context column before you plan a change.",
            "image": "/courses/postgresql/memory/26.webp"
          },
          {
            "label": "A worked example",
            "heading": "A starting point for 32 GB",
            "text": "Let's put it together for a dedicated 32 GB server, with about 100 connections. shared_buffers: 8 GB, that's 25%. effective_cache_size: 24 GB, about three quarters. work_mem: 32 MB, kept small, and raised per role where needed. maintenance_work_mem: 1 GB. And wal_buffers left on automatic, which becomes 16 MB. These are starting points, not final answers. Measure, watch for spills and swapping, and adjust.",
            "image": "/courses/postgresql/memory/27.webp"
          },
          {
            "label": "Watch it",
            "heading": "Measure before and after",
            "text": "How do you know your settings are working? Watch a few signals. Is the server swapping? That means memory is overcommitted. Are many temporary files being written? Then some queries need more work_mem. And how often are pages found in shared_buffers rather than read from disk? pg_stat_database shows these numbers. Change one thing at a time, and compare before and after.",
            "caption": "Swapping, temp files and cache hit ratio tell the story."
          },
          {
            "label": "Coming from Oracle?",
            "heading": "Familiar ideas, new names",
            "text": "If you know Oracle, here's a quick map. shared_buffers are like the buffer cache in the SGA. wal_buffers are like the redo log buffer. work_mem is like the sort and hash areas in the PGA. But there are two big differences. PostgreSQL has no total limit like pga_aggregate_target, so you must plan the multiplication yourself. And there's no automatic memory tuning like memory_target. You set the values, and you watch them.",
            "image": "/courses/postgresql/memory/29.webp"
          },
          {
            "label": "Common mistakes",
            "heading": "Four myths, busted",
            "text": "Let's bust four myths you may hear. One: shared_buffers are only for internal operations. No, every normal query reads and changes data through them. Two: effective_cache_size reserves memory. No, it's only a hint. Three: wal_buffers are always 1/32 of shared_buffers. No, they're capped, normally at 16 MB. And four: big sorts use temp_buffers. No, they spill to temporary files on disk.",
            "caption": "Shared buffers serve every query · ECS allocates nothing · wal_buffers caps at 16 MB · sorts don't use temp_buffers"
          },
          {
            "label": "Interview questions",
            "heading": "Questions you can now answer",
            "text": "You can now answer some common interview questions. What are shared_buffers, and how would you size them? What's the default, and does changing it need a restart? What does work_mem control, and why is a large value risky? What's the difference between work_mem and maintenance_work_mem? What is effective_cache_size? And how would you find out whether a query's sort spilled to disk? Try answering each one out loud, in your own words.",
            "caption": "shared_buffers sizing · work_mem risk · ECS · restart vs reload"
          },
          {
            "label": "Recap",
            "heading": "Shared, private, and a hint",
            "text": "Let's recap. Memory is the countertop, disk is the storeroom. shared_buffers is PostgreSQL's shared data cache, used by every query, and it starts at around 25% of memory. wal_buffers hold change records until commit, sized automatically. work_mem is per sort or hash step, so keep it small and raise it where needed. maintenance_work_mem speeds up vacuum and index builds. temp_buffers are only for temporary tables. And effective_cache_size is a hint for the planner, not real memory.",
            "caption": "Start shared_buffers at 25%, keep work_mem small, measure."
          }
        ]
      }
    ]
  },
  {
    "slug": "oracle",
    "title": "Oracle DBA Course",
    "short": "Oracle",
    "description": "Learn Oracle Database from zero, the way a database administrator needs it: what it is, why businesses choose it, where it came from, how it works inside, and how to run it. Free video lessons, each also written out with pictures.",
    "level": "Beginner to DBA",
    "playlist": "https://www.youtube.com/@Freedomonownterms.official/videos",
    "lessons": [
      {
        "n": 1,
        "slug": "introduction",
        "youtubeId": "miB68kDD2F0",
        "uploaded": "2026-12-20T06:18:34Z",
        "seconds": 1404,
        "title": "Oracle Database Full Introduction: Why, History, Versions and Editions",
        "description": "What a relational database is, what businesses need from one, why so many choose Oracle, where it came from, and how its versions, support, editions and cloud services work.",
        "chapters": [
          [
            "0:00",
            "Intro and today's plan"
          ],
          [
            "1:39",
            "What is a database?"
          ],
          [
            "2:12",
            "Where data comes from (ETL)"
          ],
          [
            "2:45",
            "Database vs DBMS"
          ],
          [
            "3:10",
            "Structured and unstructured data"
          ],
          [
            "3:35",
            "Life before relational databases"
          ],
          [
            "4:05",
            "Relational databases and keys"
          ],
          [
            "4:36",
            "SQL basics and command families"
          ],
          [
            "5:30",
            "PL/SQL"
          ],
          [
            "6:00",
            "The wish list"
          ],
          [
            "6:36",
            "OLTP and OLAP"
          ],
          [
            "7:05",
            "ACID: all or nothing"
          ],
          [
            "7:38",
            "Read consistency"
          ],
          [
            "8:23",
            "Security"
          ],
          [
            "8:52",
            "Scale: RAC"
          ],
          [
            "9:15",
            "High availability: Data Guard"
          ],
          [
            "9:41",
            "Backups and point-in-time recovery: RMAN"
          ],
          [
            "10:09",
            "Logical and physical backups"
          ],
          [
            "10:35",
            "Flashback"
          ],
          [
            "10:57",
            "Oracle Support"
          ],
          [
            "11:27",
            "Why Oracle ticks every box"
          ],
          [
            "11:51",
            "The trade-off: cost"
          ],
          [
            "12:20",
            "History: from a research paper to a company"
          ],
          [
            "13:25",
            "The first versions"
          ],
          [
            "13:49",
            "Written in C: runs almost anywhere"
          ],
          [
            "14:12",
            "Early trust"
          ],
          [
            "14:36",
            "Oracle7 to 10g"
          ],
          [
            "15:08",
            "11g, 12c, 19c, 23ai and 26ai"
          ],
          [
            "15:41",
            "What i, g, c and ai mean"
          ],
          [
            "16:05",
            "Oracle, the company"
          ],
          [
            "16:33",
            "Still number one in popularity"
          ],
          [
            "16:54",
            "Version numbers and release updates"
          ],
          [
            "17:35",
            "Long-term and innovation releases"
          ],
          [
            "18:00",
            "How long is 19c supported?"
          ],
          [
            "18:24",
            "Editions"
          ],
          [
            "19:02",
            "Oracle Database Free"
          ],
          [
            "19:24",
            "Paid options and licensing"
          ],
          [
            "20:18",
            "Oracle in the cloud and Autonomous Database"
          ],
          [
            "21:18",
            "Tools you will meet"
          ],
          [
            "21:42",
            "Coming from PostgreSQL?"
          ],
          [
            "22:05",
            "How to start"
          ],
          [
            "22:33",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome",
            "heading": "Hello, and welcome!",
            "text": "Hi, hello everyone, and welcome! This is the start of our Oracle Database series. I'm really glad you're here. If you've ever wondered what Oracle Database is, why the biggest banks, airlines and phone companies trust it with their most important data, and what an Oracle database administrator actually does, this video is for you. So grab a cup of tea or coffee, because we're going to take our time and explain everything simply, step by step, with lots of everyday examples."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan for today. First, we'll understand what a database is, and what relational means. Then we'll go through the wish list that every serious business has for its database, one item at a time, and see how Oracle meets it. After that, we'll travel through almost fifty years of Oracle history, see how it grew, and how its versions and support work. Then we'll look at the editions, the cloud and the tools. And finally, how you can start learning it yourself. Let's begin.",
            "image": "/courses/oracle/introduction/02.webp"
          },
          {
            "label": "Who this is for",
            "heading": "Beginners, developers and other database administrators",
            "text": "Who is this video for? If you're new to databases, this is a perfect first step. If you're a developer who writes SQL every day, but has never looked behind the database, welcome. And if you already know another database, like PostgreSQL, SQL Server or MySQL, you'll find plenty of familiar ideas here, just with Oracle's names. No prior Oracle knowledge is needed.",
            "caption": "No prior Oracle knowledge needed."
          },
          {
            "label": "Where serious data lives",
            "heading": "Where serious data lives",
            "text": "Before we start, here's why Oracle matters. When you tap your card in a shop, book a flight, or pay your phone bill, there's a good chance that, somewhere behind the scenes, an Oracle database is recording it. Banks, airlines, telecom companies and governments have used Oracle for decades, for the systems that simply cannot stop. And every one of those databases needs people who understand it. That could be you.",
            "image": "/courses/oracle/introduction/04.webp"
          },
          {
            "label": "First things first",
            "heading": "A database stores organised data",
            "text": "Let's start at the very beginning. What is a database? Imagine a small hotel that keeps its bookings on scraps of paper. Room 12, Kim, maybe paid. Room 12 again, Tom, question mark. It works for a few days, and then it becomes chaos. Two guests in one room, a lost deposit, nobody sure who has paid. Now put the same bookings into a table, with a column for the guest, the room and the number of nights. Suddenly everything is clear, and you can search it in a second. That's a database: a place where we keep organised data, with a clear format and a clear meaning.",
            "image": "/courses/oracle/introduction/05.webp",
            "caption": "Clear format, clear meaning, easy to search."
          },
          {
            "label": "Where data comes from",
            "heading": "From raw data to Extract, Transform, Load",
            "text": "But data rarely arrives neatly. Think of an airline. The airport check-in desks produce passenger lists. The website takes online bookings in its own format. The mobile app records seat changes in yet another. Put it all together and you get raw data: mixed, messy, and full of duplicates and gaps. A data team cleans it up in three steps. They extract the useful part, transform it into one clean format, and load it into the database. That's called ETL. It's a lot like a lost-luggage office: everything that comes in is sorted, labelled, and put where it can be found.",
            "image": "/courses/oracle/introduction/06.webp",
            "caption": "The useful part is extracted, reshaped and loaded."
          },
          {
            "label": "Database vs DBMS",
            "heading": "The data vs the software",
            "text": "Let's clear up two words that people often mix up. The database is the organised data itself: the tables and the rows inside them. The database management system, or DBMS, is the software that stores that data, protects it, and answers your questions about it. Oracle Database is a database management system. So is PostgreSQL, and so is SQL Server. When people say, we run Oracle, they mean this software, managing their data.",
            "caption": "Database = the data. DBMS = the software that manages it."
          },
          {
            "label": "Two kinds of data",
            "heading": "Structured vs unstructured data",
            "text": "Data comes in two broad kinds. Structured data fits neatly into rows and columns: customers, payments, bookings, stock levels. Unstructured data is everything else: photos, emails, scanned documents and long free text. Oracle is a relational database, so it truly shines with structured data. Modern versions can also store documents, JSON, and even the vectors used by artificial intelligence, but tables are its home ground.",
            "image": "/courses/oracle/introduction/08.webp"
          },
          {
            "label": "Life before relational",
            "heading": "Before relational: easy to break",
            "text": "To understand why Oracle was such a big deal, picture life before relational databases. In the 1960s and 1970s, data was mostly kept in files, or in databases shaped like a tree. Every program had to know the exact path to its data, step by step. If someone changed the layout of one file, many programs broke. And asking a new question, like, which customers in Lisbon spent more than $1,000, could mean weeks of new programming. Businesses wanted something much more flexible.",
            "image": "/courses/oracle/introduction/09.webp",
            "caption": "Every program knew the exact path to its data."
          },
          {
            "label": "Relational databases",
            "heading": "Tables linked by keys",
            "text": "The relational database fixed this. Data lives in tables. Each row is one record, like one customer, and each column is one piece of information, like the city. Tables are linked by keys. Here, every customer has a unique ID, called the primary key. The orders table stores that same ID in a column called a foreign key. So we can tell that Tom Berg in Oslo placed two orders, without copying his name and city into every order. Store each fact once, and link it. That's the relational idea.",
            "image": "/courses/oracle/introduction/10.webp",
            "caption": "Store each fact once, and link it."
          },
          {
            "label": "Talking to the database",
            "heading": "SQL: say what, not how",
            "text": "How do we talk to a relational database? With SQL, the Structured Query Language. It's an international standard, so the basics work in Oracle, PostgreSQL and SQL Server alike. Look at this query. Select the guest and the room, from the bookings table, where the nights are more than two. Notice something lovely about SQL: you only say what you want. You never say how to find it. Working that out is the database's job.",
            "image": "/courses/oracle/introduction/11.webp",
            "caption": "An international standard used by every relational database."
          },
          {
            "label": "SQL command families",
            "heading": "DDL, DML, DCL, TCL and SELECT",
            "text": "SQL commands come in a few families. Data definition language, or DDL, creates and changes structures, like CREATE TABLE and ALTER TABLE. Data manipulation language, or DML, changes the rows, with INSERT, UPDATE and DELETE. Data control language, or DCL, gives and takes away permissions, with GRANT and REVOKE. Transaction control, with COMMIT and ROLLBACK, saves or cancels your changes. And SELECT reads the data. You'll use all of them as an Oracle database administrator.",
            "caption": "Create, change, control, commit, and read."
          },
          {
            "label": "SQL and PL/SQL",
            "heading": "SQL asks. PL/SQL programs.",
            "text": "Oracle also has its own programming language on top of SQL, called PL/SQL. With plain SQL, you ask one question at a time. With PL/SQL, you can write whole programs that live inside the database: loops, conditions, error handling, and stored procedures that an application can call by name. Many banking and billing systems have thousands of lines of PL/SQL at their heart. As a database administrator, you'll read it, troubleshoot it, and sometimes tune it.",
            "caption": "Oracle's own language for code that runs inside the database."
          },
          {
            "label": "Part two",
            "heading": "Part two: the wish list",
            "text": "So now we know what a relational database is. But there are hundreds of databases out there. Why do so many big companies choose Oracle for their most important systems? To answer that, let's put ourselves in the shoes of a large bank, and write down everything it needs from a database."
          },
          {
            "label": "The wish list",
            "heading": "The wish list, part one",
            "text": "Here's the first half of the wish list. The database must be relational, with tables and SQL. It must handle OLTP, meaning live, day-to-day transactions. It must also handle OLAP, meaning analytics on years of history. And every transaction must be all or nothing, which database people call ACID. Let's look at each one.",
            "image": "/courses/oracle/introduction/15.webp"
          },
          {
            "label": "Two kinds of work",
            "heading": "OLTP and OLAP",
            "text": "OLTP stands for online transaction processing. That's paying for a coffee, booking a seat, topping up a phone: millions of small, fast changes, every single one of which must be correct. OLAP stands for online analytical processing. That's a manager asking, which city sold the most last year, and how does it compare with five years ago? Few questions, but each one reads huge amounts of history. A bank needs both, and Oracle is built to do both, often in the same database.",
            "image": "/courses/oracle/introduction/16.webp",
            "caption": "Many fast changes, and big questions on history."
          },
          {
            "label": "All or nothing",
            "heading": "ACID: all or nothing",
            "text": "Now, all or nothing. Imagine Kim sends $500 to Tom. That's two steps: take the money from Kim's account, and add it to Tom's. What if the power fails right in the middle? A serious database follows four rules. Atomic: both steps happen, or neither does. Consistent: the rules of the data are never broken. Isolated: nobody sees a half-finished transfer. And durable: once the transfer is committed, it's saved, even if the server crashes one second later. Together, these are the ACID rules, and Oracle follows them strictly.",
            "image": "/courses/oracle/introduction/17.webp",
            "caption": "Atomic, Consistent, Isolated, Durable."
          },
          {
            "label": "Readers and writers",
            "heading": "Readers never block writers",
            "text": "Oracle adds a quiet strength here, called read consistency. In Oracle, people reading data never block people changing it, and people changing data never block people reading it. If a report starts at ten o'clock, it sees the data exactly as it was at ten o'clock, even while hundreds of updates happen during the report. That's a big reason Oracle can run busy transactions and long reports at the same time.",
            "caption": "Each query sees the data as it was when it started."
          },
          {
            "label": "The wish list",
            "heading": "The wish list, part two",
            "text": "Here's the second half of the wish list. Security, to keep customers' data safe. Scale, so the database can grow with the business. High availability, so it never stops. Disaster recovery, to survive losing a whole data centre. Backups and point-in-time recovery, to undo a costly mistake. And support, someone to call, day or night, when things go wrong. Let's go through these too.",
            "image": "/courses/oracle/introduction/19.webp"
          },
          {
            "label": "Security",
            "heading": "Security in layers",
            "text": "First, security, in layers. Every user gets only the privileges they need, usually through roles. Auditing records who did what, and when. Transparent Data Encryption, or TDE, encrypts the data files, so a stolen disk is just noise. And Database Vault can stop even powerful administrators from reading sensitive business data. Banks and hospitals must prove all of this to auditors, and Oracle gives them the tools. Some of these layers are paid extras, and we'll come back to that.",
            "image": "/courses/oracle/introduction/20.webp",
            "caption": "Roles, auditing, encryption and Database Vault."
          },
          {
            "label": "Scale",
            "heading": "RAC: many servers, one database",
            "text": "Next, scale. What happens when one server isn't enough? Oracle Real Application Clusters, which everyone calls RAC, lets several servers open the same database at the same time. Users are spread across all of them, so you get more power by adding servers. And if one server fails, the others carry on. Think of a supermarket with several checkouts. If one till breaks, the queue moves to the others, and the shop stays open.",
            "image": "/courses/oracle/introduction/21.webp",
            "caption": "More power, and no single server to fail."
          },
          {
            "label": "High availability",
            "heading": "Data Guard: a standby copy, kept in step",
            "text": "Then, high availability and disaster recovery. With Oracle Data Guard, you keep a standby copy of the database, often in another city. Here, the primary is in Frankfurt and the standby is in Dublin. Every change made on the primary is recorded, shipped to the standby, and applied there, continuously. If Frankfurt has a fire or a flood, the database administrator switches the application over to Dublin. Instead of losing days, the business is back in minutes.",
            "image": "/courses/oracle/introduction/22.webp",
            "caption": "Every change shipped and applied, all the time."
          },
          {
            "label": "Point-in-time recovery",
            "heading": "RMAN: back up, restore, recover",
            "text": "Now, backups. Oracle comes with its own backup tool, called Recovery Manager, or RMAN. A common plan is a full backup on Sunday, and smaller incremental backups that only copy the changes, on the other days. Now imagine someone drops an important table on Thursday at 11:00. With RMAN, the database administrator restores the backups and replays the saved changes, right up to 10:59, one minute before the mistake. That's point-in-time recovery.",
            "image": "/courses/oracle/introduction/23.webp",
            "caption": "Point-in-time recovery: right up to before the mistake."
          },
          {
            "label": "Two kinds of backup",
            "heading": "Logical and physical backups",
            "text": "There are two kinds of backup. A logical backup, made with Oracle Data Pump, saves tables and rows as an export file. It's portable, and great for copying one schema to another database. A physical backup, made with RMAN, copies the database files themselves, and it's what you use to recover a whole database to any minute. Most companies use both: physical backups for disaster recovery, and logical exports for moving and refreshing data.",
            "image": "/courses/oracle/introduction/24.webp",
            "caption": "Data Pump exports, and RMAN backups."
          },
          {
            "label": "Undo a mistake",
            "heading": "Flashback: an undo button",
            "text": "And for smaller mistakes, there's Flashback. Say someone deletes the wrong rows from a customer table. Instead of restoring a whole database, you can ask Oracle to show you that table as it was fifteen minutes ago, and put the missing rows back. You can even bring a dropped table back from the recycle bin. It's like an undo button for the database. It has saved many database administrators on a bad day.",
            "image": "/courses/oracle/introduction/25.webp",
            "caption": "See or restore data as it was a few minutes ago."
          },
          {
            "label": "Support",
            "heading": "Someone to call for help",
            "text": "The last wish is support. When a bank's payment system is down at three in the morning, it needs someone to call. With Oracle, that's Oracle itself. The database administrator opens a service request on Oracle's support website and chooses a severity. Severity 1 means production is down, and it's worked on around the clock. The same website gives you patches and thousands of knowledge articles. This support is a yearly contract, and it's a big part of why large companies feel safe with Oracle.",
            "image": "/courses/oracle/introduction/26.webp",
            "caption": "Service requests, patches and knowledge articles."
          },
          {
            "label": "The answer",
            "heading": "Oracle ticks every box",
            "text": "So let's check the list. Relational, with SQL and PL/SQL: yes. Transactions and analytics: yes. ACID and read consistency: yes. Strong security: yes. Scale, high availability, disaster recovery and point-in-time recovery, with RAC, Data Guard, RMAN and Flashback: yes. And support from one company: yes. Oracle ticks every box. That's why it became the default choice for critical systems.",
            "image": "/courses/oracle/introduction/27.webp",
            "caption": "The catch: it is not cheap."
          },
          {
            "label": "The honest part",
            "heading": "Powerful, but not cheap",
            "text": "Here's the trade-off. Oracle is not cheap. Licences and yearly support can cost a large company millions of dollars. For a critical payment system, many companies decide the features, the track record and the support are worth it. Others, with simpler needs, choose a free database like PostgreSQL, and some move part of their systems from Oracle to PostgreSQL to save money. On this channel we cover both, because a good database administrator understands both sides.",
            "image": "/courses/oracle/introduction/28.webp",
            "caption": "A good database administrator understands both sides."
          },
          {
            "label": "Part three",
            "heading": "Part three: the history",
            "text": "So that's why companies choose Oracle. Now let's go back in time. How did a small company in California build the database that runs so much of the world? The story starts not with a product, but with a research paper."
          },
          {
            "label": "Where it started",
            "heading": "From a research paper to a company",
            "text": "In 1970, a researcher at IBM called Edgar Codd published a paper describing the relational model: keep data in tables, and ask questions with a simple language. IBM started a research project called System R to try the idea out. Meanwhile, in 1977, three engineers in California, Larry Ellison, Bob Miner and Ed Oates, started a small company called Software Development Laboratories. They read about this work and decided to build a relational database and sell it, before anyone else could.",
            "image": "/courses/oracle/introduction/30.webp",
            "caption": "Codd's relational model, 1970. SDL founded, 1977."
          },
          {
            "label": "The name",
            "heading": "Why is it called Oracle?",
            "text": "Where does the name Oracle come from? Before starting the company, Ellison had worked on a project with that code name, and the name stuck. The company itself was renamed a few times, to Relational Software, then Oracle Systems, and finally Oracle Corporation. Today the product and the company share the same name, which is why people simply say, we run Oracle.",
            "caption": "The code name of an earlier project."
          },
          {
            "label": "The first versions",
            "heading": "1979: Oracle Version 2",
            "text": "In 1979, they released Oracle Version 2, one of the first commercial SQL databases you could buy. Here's a fun fact: there never was a Version 1 on sale. Calling it Version 2 simply sounded more mature. In 1983, Version 3 was rewritten in the C language. Version 4, in 1984, added read consistency. And Version 6, in 1988, brought row-level locking and the first PL/SQL.",
            "image": "/courses/oracle/introduction/32.webp",
            "caption": "There was never a Version 1 on sale."
          },
          {
            "label": "Runs almost anywhere",
            "heading": "Written in C: runs almost anywhere",
            "text": "That rewrite in C turned out to be a masterstroke. In the 1980s, companies used many different kinds of computers: mainframes, minicomputers, Unix servers, and later PCs. Most software ran on only one of them. Because Oracle was written in C, it could be moved to almost any machine. So a company could change its computers and keep its database. That freedom won Oracle a huge number of customers.",
            "image": "/courses/oracle/introduction/33.webp",
            "caption": "Change your computer, keep your database."
          },
          {
            "label": "Early trust",
            "heading": "Trust, one system at a time",
            "text": "Of course, nobody trusts a new database overnight. Oracle's early customers included government and military organisations, who needed to share data across different computers. Each successful project became a reference for the next customer. The company went public in 1986, and by the end of the eighties it had become one of the biggest database companies in the world. Trust was built the slow way: one working system at a time.",
            "caption": "Oracle went public in 1986."
          },
          {
            "label": "Growing up",
            "heading": "Oracle7 to 10g",
            "text": "Through the nineties, Oracle grew up fast. Oracle7, in 1992, added stored procedures, triggers and integrity rules inside the database. Oracle8i, in 1999, was made for the internet era, and even let you run Java inside the database. Oracle9i, in 2001, introduced Real Application Clusters and Data Guard. And Oracle 10g, in 2003, brought grid computing, and many of the automatic tools that database administrators still use every day.",
            "image": "/courses/oracle/introduction/35.webp",
            "caption": "Procedures, the internet, RAC, Data Guard and automation."
          },
          {
            "label": "The modern releases",
            "heading": "11g, 12c, 19c and 26ai",
            "text": "Then came the modern releases. Oracle 11g, in 2007, added more automation. Oracle 12c, in 2013, introduced multitenant, where one container database can hold many smaller databases. Oracle 19c, in 2019, became the long-term release that most companies still run today. Then came 23ai. And in October 2025, Oracle announced Oracle AI Database 26ai, which replaces 23ai as the newest long-term release.",
            "image": "/courses/oracle/introduction/36.webp",
            "caption": "26ai replaced 23ai in October 2025."
          },
          {
            "label": "Those letters",
            "heading": "i, g, c and ai",
            "text": "You may wonder about those little letters after the numbers. Each one follows the big idea of its time. The \"i\" in 8i and 9i stood for internet. The \"g\" in 10g and 11g stood for grid computing. The \"c\", from 12c up to 21c, stood for cloud. And today, \"ai\", in 23ai and 26ai, stands for artificial intelligence, with features like vector search built into the database.",
            "image": "/courses/oracle/introduction/37.webp",
            "caption": "Internet, grid, cloud, artificial intelligence."
          },
          {
            "label": "Oracle, the company",
            "heading": "Oracle, the company, today",
            "text": "Over the years, Oracle the company became much more than a database. It bought business software makers, so today it sells applications for finance, human resources and supply chains. In 2010 it bought Sun Microsystems, so it now owns Java, and also MySQL, another very popular database. It builds Exadata machines, where hardware and software are designed together for the database. And it runs its own cloud. But the database is where it all began.",
            "image": "/courses/oracle/introduction/38.webp",
            "caption": "Database, MySQL, Java, applications, cloud and Exadata."
          },
          {
            "label": "Popularity",
            "heading": "Still number one in popularity",
            "text": "How popular is Oracle today? The DB-Engines website ranks more than 400 database systems by how much people search for them and talk about them. In 2026, Oracle is still number one, followed by MySQL, SQL Server and PostgreSQL. Popularity isn't the same as quality, and PostgreSQL is the one growing fastest.",
            "image": "/courses/oracle/introduction/39.webp",
            "caption": "DB-Engines ranking, September 2026."
          },
          {
            "label": "Part four",
            "heading": "Part four: versions and support",
            "text": "So we know where Oracle came from. Next, a very practical topic for every Oracle database administrator: how versions and patches work, and how long each version is supported."
          },
          {
            "label": "Version numbers",
            "heading": "Release.Release Update",
            "text": "How do you read an Oracle version number? Since 2018, Oracle names each release after a year. That's why the version after 12c was 18c, then 19c. A number like 19.27 means release 19, Release Update 27. Oracle publishes a new release update every quarter, in January, April, July and October, full of bug fixes and security fixes. Applying them, called patching, is a regular part of a database administrator's job.",
            "image": "/courses/oracle/introduction/41.webp",
            "caption": "A new Release Update every quarter."
          },
          {
            "label": "Two kinds of release",
            "heading": "Long-term vs innovation",
            "text": "Oracle has two kinds of release. Long-term releases get many years of support, and they're what companies run in production: 11g Release 2, 12.2, 19c, and now 26ai. Innovation releases, like 18c and 21c, bring new features early, but are supported for a much shorter time. They're great for trying new ideas, but most companies wait for the next long-term release before moving their important systems.",
            "image": "/courses/oracle/introduction/42.webp",
            "caption": "Production systems usually run a long-term release."
          },
          {
            "label": "How long is 19c supported?",
            "heading": "19c: supported to 2029",
            "text": "Since 19c is everywhere, how long will it be supported? Oracle extended its dates in 2025. Premier support now runs to the end of 2029, and paid extended support runs to the end of 2032. So if you learn 19c today, that knowledge will be useful for years. But companies are already planning upgrades to 26ai, and upgrade projects are a big source of work for database administrators.",
            "image": "/courses/oracle/introduction/43.webp",
            "caption": "Extended Support, a paid extra, to the end of 2032."
          },
          {
            "label": "Part five",
            "heading": "Part five: editions and cloud",
            "text": "Now, which Oracle do you actually install, and how is it paid for? Let's look at the editions, the licences and the cloud."
          },
          {
            "label": "Editions",
            "heading": "Enterprise, Standard and Free",
            "text": "Oracle Database comes in three main editions. Enterprise Edition has every feature, and it's what most large companies run. Standard Edition 2 has the core features at a lower price, but it's limited to servers with at most two processor sockets. And there's a free edition, called Oracle Database Free, which replaced the older Express Edition. The important thing is that underneath, it's the same database engine. The SQL you learn on the free edition is the same SQL that runs at a bank.",
            "image": "/courses/oracle/introduction/45.webp",
            "caption": "Same core database engine underneath."
          },
          {
            "label": "Learn at home",
            "heading": "Oracle Database Free",
            "text": "Oracle Database Free is perfect for learning. It's free to download and use, with some limits: up to two CPU threads, two gigabytes of memory, and twelve gigabytes of your own data. That's plenty for practice. You can install it on a Linux virtual machine, or run it in a container on your laptop, and in a few minutes you're typing your first queries. We'll do exactly that in an upcoming video.",
            "image": "/courses/oracle/introduction/46.webp",
            "caption": "2 CPU threads, 2 GB memory, 12 GB of data."
          },
          {
            "label": "Paid options",
            "heading": "Some features are paid options",
            "text": "Here's something that surprises many beginners. With Enterprise Edition, several famous features are paid options, bought on top. Real Application Clusters is an option. So is Partitioning, which splits huge tables into smaller pieces. So is Active Data Guard, which lets you read from the standby. And so are the Diagnostics and Tuning packs. It's like buying a car, and then paying extra for the sunroof and the navigation. A good database administrator always checks what the company has licensed before using a feature.",
            "image": "/courses/oracle/introduction/47.webp",
            "caption": "Check what is licensed before you use it."
          },
          {
            "label": "Licences",
            "heading": "Processor or Named User Plus",
            "text": "How is Oracle licensed? There are two common ways. Processor licensing counts the CPU cores of the server, and then any number of users can connect. Named User Plus counts the people, and devices, who use the database, which can be cheaper for small teams. On top of the licence, the yearly support contract is usually around a fifth of the licence price. The rules are detailed and they change, so always check Oracle's current documents.",
            "image": "/courses/oracle/introduction/48.webp",
            "caption": "Plus a yearly support contract."
          },
          {
            "label": "In the cloud",
            "heading": "Oracle in the cloud",
            "text": "Oracle doesn't only run in your own data centre. Oracle has its own cloud, called Oracle Cloud Infrastructure, or OCI. There, you can rent Oracle databases by the hour, including Autonomous Database, and Exadata. And today you can also run Oracle databases inside other clouds, through services like Oracle Database at Azure, at Amazon Web Services and at Google Cloud. Many companies run a mix: some databases on their own servers, and some in the cloud.",
            "image": "/courses/oracle/introduction/49.webp",
            "caption": "OCI, Exadata, and Oracle Database@ other clouds."
          },
          {
            "label": "Autonomous Database",
            "heading": "Routine work automated, not the thinking",
            "text": "Autonomous Database deserves a moment. Oracle describes it as self-driving, self-securing and self-repairing. It tunes itself, applies patches itself, and protects its own uptime. So, will database administrators disappear? Not at all. The routine work gets automated. But someone still has to design the data, choose the right service, secure access, plan migrations, control costs, and work out why a business report is slow. The job moves up, from routine work to real engineering.",
            "image": "/courses/oracle/introduction/50.webp",
            "caption": "Self-driving, self-securing, self-repairing."
          },
          {
            "label": "Your toolbox",
            "heading": "Tools you will meet",
            "text": "Let's meet the tools you'll use. SQL*Plus is the classic command-line tool, and it's on every Oracle server. SQLcl is a modern command-line tool with handy extras. SQL Developer is a free graphical tool, great for browsing tables and running scripts. Enterprise Manager watches many databases from one screen. RMAN handles backup and recovery. And Data Pump exports and imports data.",
            "image": "/courses/oracle/introduction/51.webp",
            "caption": "SQL*Plus, SQLcl, SQL Developer, Enterprise Manager, RMAN, Data Pump."
          },
          {
            "label": "Coming from PostgreSQL?",
            "heading": "Familiar ideas, new names",
            "text": "If you've watched our PostgreSQL series, here's a quick map. Oracle's redo logs do the same job as PostgreSQL's write-ahead log. Data Guard is like streaming replication. RMAN is like pg_basebackup, or pgBackRest. SQL*Plus is like psql. The ideas are familiar. Mostly, the names change. Learn one database deeply, and the next one becomes much easier.",
            "image": "/courses/oracle/introduction/52.webp",
            "caption": "Learn one deeply, and the other gets easier."
          },
          {
            "label": "How to start",
            "heading": "Practise, break things, fix them",
            "text": "So how do you start learning? Install Oracle Database Free on a Linux virtual machine, or in a container on your laptop. Connect with SQL*Plus or SQLcl. Create a few tables and users, and practise every day. Take a backup with RMAN, drop a table, and recover it. Break things on purpose, and fix them. And keep the official documentation open at docs.oracle.com. Hands-on practice is what turns these ideas into real skill.",
            "image": "/courses/oracle/introduction/53.webp",
            "caption": "Oracle Database Free, SQL*Plus and the official docs."
          },
          {
            "label": "Recap",
            "heading": "Let's recap",
            "text": "Let's recap. A relational database keeps data in linked tables, and we talk to it with SQL. Businesses want transactions and analytics, ACID, security, scale, high availability, disaster recovery, point-in-time recovery and support, and Oracle ticks every box, though it isn't cheap. It grew from a small start-up in 1977 to Oracle AI Database 26ai. It comes in Enterprise, Standard and Free editions, on your own servers or in the cloud.",
            "image": "/courses/oracle/introduction/54.webp"
          }
        ]
      },
      {
        "n": 2,
        "slug": "architecture",
        "youtubeId": "Zh69O6X-zuc",
        "uploaded": "2026-12-21T14:54:40Z",
        "seconds": 1402,
        "title": "Oracle Database Architecture: What Happens When You Run SELECT, UPDATE and COMMIT",
        "description": "Follow one SELECT, one UPDATE and one COMMIT through Oracle's memory, processes and files: the instance and the database, the SGA and PGA, the listener, parsing, undo and redo, checkpoints, recovery, and how it all works in a pluggable (multitenant) database.",
        "chapters": [
          [
            "0:00",
            "Welcome and today's plan"
          ],
          [
            "0:54",
            "Why architecture matters"
          ],
          [
            "1:38",
            "The big picture: instance + database"
          ],
          [
            "2:22",
            "The files on disk"
          ],
          [
            "3:02",
            "The SGA: shared memory"
          ],
          [
            "3:34",
            "Background processes"
          ],
          [
            "4:10",
            "Startup: nomount, mount, open"
          ],
          [
            "4:47",
            "Clients"
          ],
          [
            "5:10",
            "Connecting through the listener"
          ],
          [
            "5:44",
            "Dedicated server and the PGA"
          ],
          [
            "6:18",
            "The SELECT journey"
          ],
          [
            "6:38",
            "Parse: syntax and semantic checks"
          ],
          [
            "7:09",
            "Hard parse vs soft parse"
          ],
          [
            "7:41",
            "Tip: bind variables"
          ],
          [
            "8:09",
            "Execute: physical read"
          ],
          [
            "8:38",
            "Logical read"
          ],
          [
            "9:02",
            "Fetch, sorting and temp"
          ],
          [
            "9:31",
            "A common mix-up: who reads blocks?"
          ],
          [
            "9:51",
            "The UPDATE journey"
          ],
          [
            "10:12",
            "Row locks"
          ],
          [
            "10:36",
            "Undo: the before picture"
          ],
          [
            "11:00",
            "Redo: the after picture"
          ],
          [
            "11:33",
            "Read consistency"
          ],
          [
            "12:03",
            "What happens at COMMIT"
          ],
          [
            "12:31",
            "Fast commit"
          ],
          [
            "13:01",
            "When LGWR writes"
          ],
          [
            "13:25",
            "DBWn writes later"
          ],
          [
            "13:52",
            "Checkpoints"
          ],
          [
            "14:17",
            "Log switch and archiving"
          ],
          [
            "14:48",
            "Rollback"
          ],
          [
            "15:10",
            "Crash and instance recovery"
          ],
          [
            "15:47",
            "PMON cleans up"
          ],
          [
            "16:11",
            "Other SGA pools"
          ],
          [
            "16:36",
            "Standalone (non-CDB) vs pluggable (CDB)"
          ],
          [
            "17:17",
            "Inside a container database"
          ],
          [
            "17:59",
            "What PDBs share, and what they don't"
          ],
          [
            "18:40",
            "Connecting to a PDB"
          ],
          [
            "19:19",
            "The journey inside a PDB"
          ],
          [
            "20:02",
            "CDB startup and recovery"
          ],
          [
            "20:38",
            "Standalone or pluggable: which one?"
          ],
          [
            "21:11",
            "Coming from PostgreSQL?"
          ],
          [
            "21:48",
            "The whole journey, replayed"
          ],
          [
            "22:16",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome back",
            "heading": "What happens inside Oracle when you run a query?",
            "text": "Hi, hello everyone, and welcome back to our Oracle Database series. In the first video, we saw what Oracle is, where it came from, and its versions and editions. Today, we open the bonnet. We'll follow real SQL statements, a SELECT, an UPDATE and a COMMIT, as they travel through Oracle's memory, its processes and its files. And you'll see exactly where each step hits. By the end, you'll know exactly what happens between pressing Enter and seeing your result."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan. First, why architecture matters at all. Second, the big picture: the instance and the database. Third, how you connect, through the listener. Fourth, the journey of a SELECT. Fifth, an UPDATE and a COMMIT, step by step, including what happens on disk and what doesn't. And sixth, what happens when things go wrong, like a power cut, and how Oracle recovers without losing a single committed change. Finally, we'll compare standalone and pluggable databases, so you know exactly what changes in each.",
            "image": "/courses/oracle/architecture/02.webp"
          },
          {
            "label": "Why it matters",
            "heading": "Query in, result out",
            "text": "From the outside, a database looks simple. A query goes in, and a result comes out. Architecture is everything in between: which part of memory is used, which process does the work, and which file on disk is touched. You can use Oracle for years without knowing any of it. But the day something is slow, or broken, this is the knowledge that tells you where to look.",
            "image": "/courses/oracle/architecture/03.webp"
          },
          {
            "label": "Two kinds of people",
            "heading": "The passenger and the engineer",
            "text": "Think of an aeroplane. A passenger only needs to know the seat number and the destination. An aircraft engineer knows every engine part, and why it makes that noise. Developers can be passengers. But a database administrator has to be the engineer. When an error like ORA-12541: TNS:no listener, appears at two in the morning, the engineer knows which part to check first. So let's become engineers.",
            "image": "/courses/oracle/architecture/04.webp"
          },
          {
            "label": "The big picture",
            "heading": "An Oracle server has two halves",
            "text": "Here is the map we'll use for the whole video. Let's build it piece by piece. At the bottom are the files on disk. Oracle calls these files the database. They stay there even when the server is switched off. Above them is the instance: a block of shared memory called the SGA, plus a team of background processes. The instance lives only in memory, so it disappears when you shut down. Put simply, the database is the storeroom, and the instance is the kitchen that opens every morning to cook with what's in it. On the left are the client, the listener and a server process, which we'll meet in a moment. Instance plus database: together, that's an Oracle database server. This map shows a standalone database, the classic design. Near the end, we'll see how it changes when the database is pluggable.",
            "image": "/courses/oracle/architecture/05.webp"
          },
          {
            "label": "The files",
            "heading": "What lives on disk",
            "text": "Let's look at the files. Data files hold your tables and indexes, every row you've ever saved. The undo files keep old versions of changed rows, and we'll see why that's so useful. Temp is scratch space for big sorts. The control files are the database's passport: they list every file and remember how far the database has saved. Online redo logs record every change, as it happens, in a few groups that are used in turn. Archived logs are copies of full redo logs, kept for recovery. And outside the database itself, the parameter file holds the settings, like memory sizes, and the password file lets administrators log in even when the database is closed.",
            "image": "/courses/oracle/architecture/06.webp"
          },
          {
            "label": "The SGA",
            "heading": "Memory that everyone shares",
            "text": "Now the memory. The SGA, the system global area, is shared by every session. It has three parts you must know. The shared pool keeps SQL that has already been worked out, in the library cache, and facts about your tables and users, in the data dictionary cache. The database buffer cache holds copies of data blocks read from disk, so the next reader finds them in memory. And the redo log buffer is a small notepad where every change is jotted down before it goes to disk. There are a few smaller pools too, but these three do most of the work.",
            "image": "/courses/oracle/architecture/07.webp"
          },
          {
            "label": "Background processes",
            "heading": "The team that works behind the scenes",
            "text": "Next, the background processes. These are workers that start with the instance and run all the time. The database writer, DBWn, writes changed blocks from memory to the data files. The log writer, LGWR, writes the redo notepad to the online redo logs. The checkpoint process records how far the database has saved. SMON, the system monitor, repairs the instance after a crash. PMON, the process monitor, cleans up after sessions that die. LREG tells the listener which databases are open. And the archiver copies full redo logs to the archive. You'll see every one of them at work today.",
            "image": "/courses/oracle/architecture/08.webp"
          },
          {
            "label": "Starting up",
            "heading": "Three steps: nomount, mount, open",
            "text": "How does it all come alive? Startup happens in three steps. First, NOMOUNT. Oracle reads the parameter file, sets aside the SGA in memory, and starts the background processes. The instance exists, but no database is attached yet. Second, MOUNT. The instance reads the control files, so now it knows where every data file and redo log lives. Third, OPEN. Oracle opens the data files and the online redo logs, and users can finally work. And if the last shutdown was a crash, this is when SMON quietly repairs things. Remember these three steps. Every database administrator uses them.",
            "image": "/courses/oracle/architecture/09.webp"
          },
          {
            "label": "Clients",
            "heading": "Many ways to talk to Oracle",
            "text": "Before any query runs, someone has to connect. The program you use is called the client. It could be a tool like SQL Developer or SQL*Plus, or the application your company built, like a shop website or a banking app. In our story, the client is a small shop app used by Amara Okafor, who wants to check her customer record. Her app could be on a laptop in Lagos while the database sits in a data centre far away.",
            "image": "/courses/oracle/architecture/10.webp"
          },
          {
            "label": "Connecting",
            "heading": "The listener opens the door",
            "text": "Here's how Amara's app connects. The app sends a request over the network to the listener, which waits on port 1521. The listener checks which database she asked for. LREG told it earlier which ones are open. Then the listener starts a new server process just for Amara, and hands the connection over. From now on, Amara's app talks directly to her server process. The listener steps back and waits for the next guest, like a hotel receptionist who hands you to a personal butler. If the listener isn't running, this is exactly where you'd see ORA-12541: TNS:no listener.",
            "image": "/courses/oracle/architecture/11.webp"
          },
          {
            "label": "Dedicated server",
            "heading": "One session, one server process",
            "text": "This setup is called a dedicated server. Each session gets its own server process, and each server process has its own private memory, the PGA. The PGA holds things that belong only to Amara's session: her session details, the state of her open queries, and work areas for sorting and joining. If a thousand people connect, you get a thousand server processes and a thousand small PGA areas, but still one shared SGA. There is also a shared server mode, where a few processes serve many users, but dedicated is what you'll see almost everywhere.",
            "image": "/courses/oracle/architecture/12.webp"
          },
          {
            "label": "Our first query",
            "heading": "Amara asks: where do I live?",
            "text": "Now the fun part. Amara's app runs a simple query that asks for the name and city of customer 101. She is customer 101. Let's follow this one SELECT all the way through Oracle. Every query goes through three stages: parse, execute and fetch. We'll watch each of them happen.",
            "caption": "SELECT name, city FROM customers WHERE id = 101;"
          },
          {
            "label": "Step 1: parse",
            "heading": "Is the SQL valid?",
            "text": "Stage one is parse. The statement travels from Amara's app to her server process. First comes the syntax check: is this proper SQL, spelled correctly, with the keywords in the right order? Then comes the semantic check: does a table called customers really exist, do the columns name and city exist, and is Amara allowed to read it? To answer those questions, the server process looks in the data dictionary cache in the shared pool. If those facts aren't there yet, Oracle reads them from the data dictionary on disk, and keeps them in the cache for next time.",
            "image": "/courses/oracle/architecture/14.webp"
          },
          {
            "label": "Step 1: parse",
            "heading": "Hard parse or soft parse?",
            "text": "Next, Oracle turns the text of the statement into a hash, a kind of fingerprint, and looks for that fingerprint in the library cache. Has anyone run exactly this statement before? This is the first time, so there's no match. That's called a hard parse. The optimizer now has to work out the best way to get the data, for example using the index on id instead of reading the whole table. That plan is saved in the library cache. The next time anyone runs the same statement, Oracle finds it straight away. That's a soft parse, and it's much cheaper.",
            "image": "/courses/oracle/architecture/15.webp"
          },
          {
            "label": "A tip for developers",
            "heading": "Use bind variables",
            "text": "Here's a tip that makes a big difference. If an app sends WHERE id = 101, then WHERE id = 102, then 103, each text is different, so each one is a hard parse. With thousands of users, the shared pool fills up with near copies, and the server burns time on parsing. Instead, apps should use a bind variable, written with a colon, like :id. The text is then always the same, so Oracle parses it once and reuses the plan for everyone.",
            "caption": "WHERE id = 101, WHERE id = 102 ... are different texts. WHERE id = :id is one shared plan."
          },
          {
            "label": "Step 2: execute",
            "heading": "Find the data block",
            "text": "Stage two is execute. Oracle stores rows inside blocks, usually 8 KB each. Following the plan, the server process works out which block holds customer 101, and first checks the buffer cache. It isn't there. So the server process itself reads the block from the data file on disk, and places a copy in the buffer cache. That's called a physical read. Notice who did the reading: Amara's own server process, not the database writer. The database writer only ever writes.",
            "image": "/courses/oracle/architecture/17.webp"
          },
          {
            "label": "Step 2: execute",
            "heading": "Memory is thousands of times faster",
            "text": "Now imagine Amara runs the same query again a minute later. This time it's a soft parse, because the plan is already in the library cache. And when the server process checks the buffer cache, the block is already there. No trip to disk at all. That's called a logical read, and it's thousands of times faster than reading from disk. This is why the buffer cache is so important: a well-sized cache means most reads never touch the disk.",
            "image": "/courses/oracle/architecture/18.webp"
          },
          {
            "label": "Step 3: fetch",
            "heading": "The rows travel back to Amara",
            "text": "Stage three is fetch. The server process takes the row out of the block and sends it back over the network to Amara's app. Amara Okafor, Lagos. If the query had returned thousands of rows, they'd come back in batches, not all at once. And if it had an ORDER BY, the sorting would happen in her PGA, in its sort area. When a sort is too big for the PGA, Oracle spills it to the temp files on disk, which is much slower. That's one reason big reports can suddenly slow down.",
            "image": "/courses/oracle/architecture/19.webp"
          },
          {
            "label": "A common myth",
            "heading": "Who reads blocks from disk? Not DBWn",
            "text": "Let's clear up a very common mix-up. Which process reads data blocks from disk into the buffer cache? Many people think it's the database writer. It isn't. The user's own server process does the reading. The database writer only writes changed blocks back to disk. Keep that picture in mind, and the rest of today's journey will make much more sense.",
            "caption": "The server process reads. The database writer only writes."
          },
          {
            "label": "Our second statement",
            "heading": "Amara moves from Lagos to Lisbon",
            "text": "Good news for Amara: she has moved from Lagos to Lisbon, so her address must change. The app runs an UPDATE that changes her city to Lisbon. Reading was simple. Changing data is where Oracle's design really shines, because it has to be fast, safe if the power fails, and fair to everyone else reading at the same time. Let's watch every step.",
            "caption": "UPDATE customers SET city = 'Lisbon' WHERE id = 101;"
          },
          {
            "label": "UPDATE, step by step",
            "heading": "Parse, find the block, lock the row",
            "text": "The update is parsed just like the select: syntax, semantics, and a look in the library cache. Then the server process finds the block holding customer 101. It's already in the buffer cache from our select, so there's no disk read. Before changing anything, Oracle locks that one row. Only that row, not the whole table. Anyone else who tries to change customer 101 now has to wait. But people changing other customers carry on as normal.",
            "image": "/courses/oracle/architecture/22.webp"
          },
          {
            "label": "UPDATE, step by step",
            "heading": "Keep the old value in undo",
            "text": "Next, before overwriting Lagos, Oracle saves the old value. It writes Lagos into an undo block, which lives in the buffer cache too, and belongs to the undo files on disk. Undo is the before picture. It's used for two things. If Amara changes her mind and rolls back, Oracle copies the old value back from undo. And while her change isn't committed yet, other people who read the row are shown the old value, from undo. We'll see that in a minute.",
            "image": "/courses/oracle/architecture/23.webp"
          },
          {
            "label": "UPDATE, step by step",
            "heading": "Jot it down in the redo log buffer",
            "text": "Now the redo. Every change Oracle makes, it first describes in a redo entry, in the redo log buffer. Redo is the after picture: enough information to repeat the change if it's ever lost. There's one entry for the undo block we just wrote, and one for the change to the data block itself. Only then does Oracle change the block: Lagos becomes Lisbon. The block is now different from the copy on disk, so it's called a dirty block. And here's the key point: nothing has been written to the data files yet. The change exists only in memory.",
            "image": "/courses/oracle/architecture/24.webp"
          },
          {
            "label": "Read consistency",
            "heading": "Readers never wait for writers",
            "text": "Meanwhile, in another office, Kenji Tanaka opens the same customer record. Amara hasn't committed yet. What should Kenji see? Oracle's rule is simple: you only ever see committed data. So Oracle takes the dirty block, applies the undo, and builds a consistent copy of the block, as it was before the change. Kenji sees Lagos. He doesn't wait for Amara's lock, and Amara doesn't wait for him. Readers don't block writers, and writers don't block readers. That's read consistency, and undo makes it possible.",
            "image": "/courses/oracle/architecture/25.webp"
          },
          {
            "label": "COMMIT",
            "heading": "What really happens at commit",
            "text": "Amara's app now sends COMMIT. This is the moment the change becomes permanent. Oracle gives the transaction a system change number, or SCN, a kind of timestamp that always goes up. A commit record is added to the redo log buffer. Then the log writer wakes up and writes the redo log buffer to the current online redo log on disk. That one small write is what makes the change safe. As soon as it finishes, Oracle releases Amara's lock and replies: commit complete.",
            "image": "/courses/oracle/architecture/26.webp"
          },
          {
            "label": "Fast commit",
            "heading": "Commit writes redo, not the data",
            "text": "Look closely at the screen. After commit complete, the changed data block is still dirty, in memory. The data file on disk still says Lagos! Is that dangerous? No. The redo on disk describes the change exactly, so if anything happens, Oracle can repeat it. Writing a small piece of redo, in order, to the end of a log is very fast. Writing scattered data blocks all over the data files is slow. So Oracle does the fast write at commit, and leaves the slow work for later. This is called fast commit.",
            "image": "/courses/oracle/architecture/27.webp"
          },
          {
            "label": "The log writer",
            "heading": "When does LGWR write?",
            "text": "The log writer doesn't only write at commit. It writes the redo log buffer at every commit, every three seconds, when the buffer is one third full, and always before the database writer writes a changed block to disk. That last rule is called write-ahead logging. The redo always reaches disk before the data it describes. Because the log writer empties the buffer so often, the redo log buffer can be small, usually just a few megabytes.",
            "image": "/courses/oracle/architecture/28.webp"
          },
          {
            "label": "The database writer",
            "heading": "Dirty blocks go to disk later",
            "text": "So when do dirty blocks reach the data files? The database writer writes them later, in batches. It writes when the buffer cache needs free space for new blocks, and when a checkpoint asks it to. Writing many blocks at once, at a quiet moment, is far more efficient than writing each one the instant it changes. Now our block is written: the data file finally says Lisbon, and the block in memory is clean again. Amara's change took the long way round, but it was safe at every moment.",
            "image": "/courses/oracle/architecture/29.webp"
          },
          {
            "label": "Checkpoints",
            "heading": "Marking how far we have saved",
            "text": "A checkpoint is Oracle's way of saying: everything up to this point is safely in the data files. The checkpoint process asks the database writer to write dirty blocks, and then records the checkpoint's SCN in the control files and in the header of every data file. Why does that matter? Because after a crash, Oracle only needs to replay the redo from the last checkpoint onwards, not from the beginning of time. Frequent checkpoints mean a faster recovery.",
            "image": "/courses/oracle/architecture/30.webp"
          },
          {
            "label": "Log switch",
            "heading": "Redo logs are used in turn",
            "text": "The online redo logs are a small set of groups, used in a circle. The log writer fills group one. When it's full, Oracle does a log switch, and the log writer moves on to group two. A log switch also starts a checkpoint. If the database is in ARCHIVELOG mode, as every production database should be, the archiver copies the full group one to an archived log. Only after it's archived, and checkpointed, can group one be reused. Those archived logs are what let you recover to any point in time, together with an RMAN backup.",
            "image": "/courses/oracle/architecture/31.webp"
          },
          {
            "label": "Rollback",
            "heading": "Changed your mind? Undo it",
            "text": "What if Amara had pressed cancel instead of commit? Let's rewind. Her app sends ROLLBACK. Oracle reads the before picture from undo, and puts Lagos back into the data block. That change is also protected by redo, of course. Then the row lock is released, and it's as if the update never happened. This is why undo exists: rollback, plus the read consistency we saw with Kenji.",
            "image": "/courses/oracle/architecture/32.webp"
          },
          {
            "label": "Crash!",
            "heading": "A power cut, right after commit",
            "text": "Back to the real story, where Amara committed. Now imagine the worst. A second after commit complete, before the database writer has written her block, the power fails. Everything in memory is gone: the buffer cache, the redo log buffer, every process. On disk, the data file still says Lagos. But the online redo log holds her committed change. When the server comes back and the database opens, SMON starts instance recovery. First it rolls forward: it replays the redo from the last checkpoint, and Lisbon is back. Then it rolls back anything that was never committed, using undo. Not one committed change is lost.",
            "image": "/courses/oracle/architecture/33.webp"
          },
          {
            "label": "Process monitor",
            "heading": "When a session dies",
            "text": "A smaller accident: Amara's laptop crashes in the middle of another update, while she's holding a row lock. Her server process is left with nobody to talk to. PMON, the process monitor, notices the dead session. Oracle rolls back her unfinished work using undo, releases her locks so other people can carry on, and frees her server process and her PGA. Nobody has to restart anything. The database cleans up after itself.",
            "image": "/courses/oracle/architecture/34.webp"
          },
          {
            "label": "More in the SGA",
            "heading": "A few smaller pools",
            "text": "To keep our map simple, we left out a few smaller areas of the SGA. The large pool is used for big jobs like RMAN backups and parallel queries, so they don't crowd the shared pool. The Java pool is for Java code running inside the database. The streams pool is used by replication tools. And there's an optional In-Memory area, which keeps tables in a column format for very fast reports. We'll cover sizing all of these in the next video.",
            "caption": "Large pool: backups and parallel work. Java pool: Java code. Streams pool: replication. In-Memory: optional column store."
          },
          {
            "label": "Two kinds of database",
            "heading": "Standalone or pluggable?",
            "text": "So far, everything we've followed was a standalone Oracle database, also called a non-CDB. One instance, one database. That's how Oracle worked for decades, and many companies still run standalone databases on version 19c and older. But in version 12c, Oracle added a second design: the multitenant container database, or CDB. Inside it live one or more pluggable databases, called PDB's. From 12c to 19c, you can choose either design. From version 21c, including 23ai and 26ai, the container database is the only choice. So let's see exactly what changes, and what stays the same.",
            "image": "/courses/oracle/architecture/36.webp"
          },
          {
            "label": "Inside a CDB",
            "heading": "One building, many flats",
            "text": "Here's a container database on our map. The top half hasn't changed at all. There's still one instance: one SGA and one set of background processes. The change is in the files. First comes the root container, called CDB$ROOT. It holds Oracle's own system data, and the common users that exist in every container. Next is the seed, PDB$SEED, a read-only template that Oracle copies when you create a new pluggable database. And then come your pluggable databases. Here we have two: one for Amara's shop, and one for the staff records. To its users, each one looks like a complete database of its own. Think of a block of flats. The building and its plumbing are shared, but every flat has its own front door and its own furniture.",
            "image": "/courses/oracle/architecture/37.webp"
          },
          {
            "label": "Shared or separate?",
            "heading": "What PDBs share, and what they don't",
            "text": "So what is shared, and what belongs to each pluggable database? Shared by everyone: the instance, so the SGA and all the background processes. The control files. The online redo logs and the archived logs: there is one stream of redo for the whole container. And the parameter file, and the listener. Now, what does each PDB have of its own? Its own system files, with its own data dictionary for its own tables and users. Its own data files, for your tables. Its own undo, which has been the default since version 12.2. And its own temp files. In a standalone database, there's simply one set of each. In a container, every PDB gets its own set, while the redo and the control files stay shared.",
            "image": "/courses/oracle/architecture/38.webp"
          },
          {
            "label": "Connecting to a PDB",
            "heading": "Each PDB is a service",
            "text": "Connecting works through the same listener. In a standalone database, you connect to the database's service name, and you're in. In a container, LREG registers every pluggable database with the listener as its own service. Amara's app asks for the service called SHOP_PDB. The listener starts her server process, exactly as before, but this session is attached to the shop PDB, so she only sees the shop's tables. Meanwhile Kenji, in the staff office, connects to the HR service, and lands in the other PDB. Both sessions share one SGA, but neither can see the other's data. And an administrator can connect to the root container, to look after the whole building.",
            "image": "/courses/oracle/architecture/39.webp"
          },
          {
            "label": "The journey in a PDB",
            "heading": "Same steps, one shared redo",
            "text": "Now let's run Amara's update again, this time inside the shop PDB. The steps are exactly the same. Parse in the shared pool. Find the block in the buffer cache, where every block is tagged with the container it belongs to. Save the old value in undo, and here's one difference: the undo goes to the shop PDB's own undo. Write the redo into the shared redo log buffer, next to redo from the HR PDB. At commit, the one log writer writes redo for every PDB into the same online redo logs. And later, the database writer saves the block to the shop's own data file. So in a standalone database and in a pluggable database, a statement takes the same journey. Only the address on the envelope changes.",
            "image": "/courses/oracle/architecture/40.webp"
          },
          {
            "label": "Startup and recovery",
            "heading": "One instance, one shared fate",
            "text": "Startup changes a little too. Starting a container database opens the instance and the root container first. Each pluggable database then opens on its own, so you can open, close or patch one PDB while the others keep running. But remember, they all share one instance. If the instance crashes, every PDB goes down together. When it restarts, SMON recovers the whole container in one pass, using the shared redo. In a standalone database, the same crash takes down just that one database. That's the trade-off of sharing: fewer instances to run and patch, but one engine for everything.",
            "image": "/courses/oracle/architecture/41.webp"
          },
          {
            "label": "Standalone or pluggable?",
            "heading": "Which one will you meet?",
            "text": "So which one will you meet? Many companies still run standalone databases on 19c, and you'll see them for years to come. New databases on 21c, 23ai or 26ai are always container databases. And since 19c, you can create up to three pluggable databases in one container without paying for the extra multitenant option. The good news is that everything we followed today, the memory, the processes, and the journey of a SELECT, an UPDATE and a COMMIT, works the same way in both. Learn it once, and you understand both designs.",
            "caption": "Non-CDB: 19c and older. CDB: optional from 12c, the only choice from 21c, 23ai and 26ai. Up to 3 PDBs without the Multitenant option."
          },
          {
            "label": "Coming from PostgreSQL?",
            "heading": "Same ideas, different names",
            "text": "If you watched our PostgreSQL series, much of this will feel familiar. Oracle's buffer cache is like shared_buffers. Redo is like the write-ahead log, and the log writer is like the WAL writer. The database writer and checkpoint process are like PostgreSQL's background writer and checkpointer. The PGA is like work_mem. The biggest difference is undo. Oracle keeps old versions in separate undo, while PostgreSQL keeps old row versions inside the table itself, which is why it needs vacuum. And a PostgreSQL cluster holding several databases is a little like a container holding its pluggable databases.",
            "caption": "Buffer cache = shared_buffers. Redo = WAL. LGWR = WAL writer. DBWn + CKPT = background writer + checkpointer. PGA = work_mem. Undo: old row versions in the table."
          },
          {
            "label": "The whole journey",
            "heading": "SELECT, UPDATE, COMMIT: the replay",
            "text": "Let's replay the whole journey in one go. Amara connects through the listener, and gets her own server process. Her select is parsed in the shared pool. Her server process reads the block from the data file into the buffer cache, and the row goes back to her. Her update saves Lagos in undo, writes redo, and changes the block in memory. At commit, the log writer writes the redo to disk. Commit complete. And later, the database writer quietly saves the block to the data file.",
            "image": "/courses/oracle/architecture/44.webp"
          },
          {
            "label": "Recap",
            "heading": "Memory, processes, files",
            "text": "Let's recap. An Oracle server is an instance, which is memory and processes, plus a database, which is files. You connect through the listener and get your own server process and PGA. Every statement is parsed in the shared pool, hard the first time, soft after that. Blocks are read into the buffer cache by your server process. Every change writes undo, the before picture, and redo, the after picture. At commit, the log writer writes the redo to disk, and the database writer saves the blocks later. A standalone database has one set of files, while a container database shares one instance, the control files and the redo between its pluggable databases, each with its own data and undo. And if anything crashes, redo and undo bring everything back.",
            "caption": "Parse in the shared pool. Read into the buffer cache. Undo = before. Redo = after. Commit = LGWR writes redo."
          }
        ]
      },
      {
        "n": 3,
        "slug": "memory",
        "youtubeId": "cuO2hNqpkCg",
        "uploaded": "2026-12-21T15:07:38Z",
        "seconds": 1154,
        "title": "Oracle Memory Explained: How to Size the SGA and PGA",
        "description": "Size a real 64 GB server step by step: how to split the RAM between the SGA and the PGA, what happens when memory is too small or too big, how Oracle's advisors show you the right numbers, huge pages on Linux, and memory limits for pluggable databases.",
        "chapters": [
          [
            "0:00",
            "Welcome and today's plan"
          ],
          [
            "0:53",
            "A picture to keep in mind: library and desks"
          ],
          [
            "1:26",
            "Two kinds of memory: SGA and PGA"
          ],
          [
            "2:06",
            "Why sizing matters"
          ],
          [
            "2:42",
            "Splitting the server's RAM"
          ],
          [
            "3:13",
            "Online vs reporting: 80/20 or 50/50"
          ],
          [
            "3:46",
            "Three ways: manual, ASMM, AMM"
          ],
          [
            "4:28",
            "Which one to use"
          ],
          [
            "4:58",
            "Inside the SGA"
          ],
          [
            "5:31",
            "Granules and MMAN"
          ],
          [
            "6:05",
            "Floors and ceilings: sga_max_size"
          ],
          [
            "6:38",
            "The buffer cache"
          ],
          [
            "7:11",
            "The shared pool and ORA-04031"
          ],
          [
            "7:47",
            "Large, Java and streams pools, log buffer, In-Memory"
          ],
          [
            "8:26",
            "The PGA and pga_aggregate_target"
          ],
          [
            "8:58",
            "When a sort fits: optimal"
          ],
          [
            "9:19",
            "Spilling to TEMP: one-pass and multi-pass"
          ],
          [
            "10:00",
            "pga_aggregate_limit and ORA-04036"
          ],
          [
            "10:41",
            "Idle sessions use memory too"
          ],
          [
            "11:14",
            "Checking your memory settings"
          ],
          [
            "11:39",
            "v$sgainfo and v$pgastat"
          ],
          [
            "12:06",
            "The SGA target advisor"
          ],
          [
            "12:44",
            "The PGA target advisor"
          ],
          [
            "13:20",
            "Changing memory safely"
          ],
          [
            "13:57",
            "Huge pages on Linux"
          ],
          [
            "14:37",
            "Turning huge pages on"
          ],
          [
            "15:14",
            "Standalone vs container database memory"
          ],
          [
            "15:45",
            "Noisy neighbours: PDB memory limits"
          ],
          [
            "16:23",
            "Worked example: a 64 GB server"
          ],
          [
            "17:06",
            "Five common mistakes"
          ],
          [
            "17:37",
            "Coming from PostgreSQL?"
          ],
          [
            "18:10",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome back",
            "heading": "How much memory should Oracle get?",
            "text": "Hi, hello everyone, and welcome back to our Oracle Database series. In the last video, we followed a SELECT, an UPDATE and a COMMIT through Oracle's memory, its processes and its files. Today, we stay inside the memory, and answer the question every new database administrator asks: how big should the SGA and the PGA be? We'll size a real server step by step, see what happens when memory is too small or too big, and learn how Oracle itself tells you the right numbers."
          },
          {
            "label": "Today's plan",
            "heading": "Six stops on today's journey",
            "text": "Here's our plan. First, a quick refresher on the two kinds of Oracle memory. Second, how to split a server's RAM. Third, the three ways Oracle can manage memory for you. Fourth, the SGA and its pools, one by one. Fifth, the PGA, and what happens when a sort doesn't fit. And sixth, Oracle's own advisors, the commands to check and change memory, huge pages on Linux, and memory in pluggable databases. We'll finish with a complete sizing example.",
            "image": "/courses/oracle/memory/02.webp"
          },
          {
            "label": "A picture to keep in mind",
            "heading": "The shared library and your own desk",
            "text": "Think of an office. In the middle is a shared library, with books and files that everyone uses. If a colleague has already fetched a file, you can read it straight away. That's the SGA. Then every employee has their own desk, for their own papers and their own work in progress. Nobody else touches it. That's the PGA. Make the library too small, and people keep walking to the archive in the basement. Give everyone a huge desk, and there's no floor space left for the library, or for the corridors the building needs. Memory sizing is simply planning this office.",
            "image": "/courses/oracle/memory/03.webp"
          },
          {
            "label": "Two kinds of memory",
            "heading": "One shared area, many private ones",
            "text": "Here is the picture from our last video. At the top is the SGA, the system global area. There is one per instance, and every session shares it: the buffer cache, the shared pool, the log buffer. Now, sessions connect. Each one gets its own server process, and each server process gets its own PGA, the program global area. The PGA holds that session's private things: its login details, the state of its open cursors, and, most important for sizing, its work areas for sorting and hashing. So the SGA is one big shared block, sized once. The PGA is many small private blocks, and their total depends on how many sessions you have, and what they're doing.",
            "image": "/courses/oracle/memory/04.webp"
          },
          {
            "label": "Why sizing matters",
            "heading": "Too small is slow, too big is worse",
            "text": "Why does sizing matter so much? Let's take a server with 64 GB of RAM. If the SGA is too small, Oracle can't keep enough blocks in memory, so it reads the same data from disk again and again. SQL gets parsed over and over, and sorts spill to disk. Everything is slower. But the opposite is worse. Give Oracle more than the server really has, and the operating system starts swapping memory to disk. Now everything on the server crawls, and in the worst case, Linux kills a process to save itself. So the goal is the sweet spot: as much as Oracle can use well, and never more than the server can give.",
            "image": "/courses/oracle/memory/05.webp"
          },
          {
            "label": "Splitting the RAM",
            "heading": "Start with the whole server",
            "text": "Let's size Amara's online shop server properly. It has 64 GB of RAM, and it runs only the database. First, leave room for the operating system, its file cache, monitoring agents and backups. A common starting point is to keep about 20% for all of that, here around 13 GB. If the server also runs other software, keep more. The remaining 80%, about 51 GB, is Oracle's budget. That budget is shared between the SGA and all the PGAs together.",
            "image": "/courses/oracle/memory/06.webp"
          },
          {
            "label": "Splitting the RAM",
            "heading": "Busy shop or big reports?",
            "text": "How do you split it? Oracle's own tuning guide gives a classic starting point. For an online system, like a shop with many short transactions, give about 80% of Oracle's budget to the SGA and 20% to the PGA. Here, that's about 40 GB and 10 GB. For a reporting or data warehouse system, with big sorts and joins, the PGA needs much more, so start nearer half and half, about 25 GB each. These are starting points, not laws. Later in this video, Oracle's advisors will tell us whether to move them.",
            "image": "/courses/oracle/memory/07.webp"
          },
          {
            "label": "Who moves the memory?",
            "heading": "Three ways to manage memory",
            "text": "Once you have the numbers, who moves memory around inside them? Oracle gives you three ways. The first is manual. You size every pool yourself: the buffer cache, the shared pool, the large pool, the Java pool, and the PGA. It gives you full control, but nothing adapts when the workload changes. The second is automatic shared memory management, ASMM for short. You set just two numbers: SGA_TARGET for the shared memory, and PGA_AGGREGATE_TARGET for the private memory. Oracle then moves memory between the pools inside the SGA by itself. The third is automatic memory management, AMM. You set one number, MEMORY_TARGET, and Oracle moves memory even between the SGA and the PGA.",
            "image": "/courses/oracle/memory/08.webp"
          },
          {
            "label": "Which one to use?",
            "heading": "The usual choice: ASMM",
            "text": "AMM sounds like the easiest, and on a small test server it's fine. But it has a catch on Linux: it can't use huge pages, which we'll meet later, and big databases need huge pages. So for production servers with more than a few gigabytes, Oracle recommends automatic shared memory management: SGA_TARGET plus PGA_AGGREGATE_TARGET. That's what we'll use for Amara's shop. And manual sizing is still useful for one thing: setting a minimum for a pool that must never shrink too far.",
            "image": "/courses/oracle/memory/09.webp"
          },
          {
            "label": "Inside the SGA",
            "heading": "One target, many pools",
            "text": "Let's open the SGA of Amara's shop, with SGA_TARGET set to 40 GB. Oracle shares it out. The buffer cache gets the biggest part, here about 28 GB, because caching data blocks saves the most disk reads. The shared pool gets about 8 GB, for parsed SQL and the data dictionary. The large pool, the Java pool and the streams pool get smaller slices. And the log buffer is tiny, just a few megabytes, but it's always there. These sizes aren't fixed. With automatic shared memory, they're just where Oracle has put the memory today.",
            "image": "/courses/oracle/memory/10.webp"
          },
          {
            "label": "Memory on the move",
            "heading": "Memory moves in granules",
            "text": "So how does Oracle move memory? The SGA is divided into equal pieces called granules. On a small SGA, a granule is 4 MB. On bigger ones, it's 16 MB or more. A background process called MMAN, the memory manager, watches the pools. Suppose that in the morning, lots of new reports arrive, and the shared pool is under pressure. MMAN takes a few granules from the buffer cache, and hands them to the shared pool. In the evening, when the batch jobs read lots of data, granules can move back. The total never goes over SGA_TARGET.",
            "image": "/courses/oracle/memory/11.webp"
          },
          {
            "label": "Floors and ceilings",
            "heading": "A minimum and a maximum",
            "text": "Two more settings give you control. If you also set a pool's own size, like SHARED_POOL_SIZE, while using SGA_TARGET, that value becomes a floor. MMAN can grow the shared pool, but never shrink it below that. And SGA_MAX_SIZE is the ceiling. It's the most the SGA can ever reach while the instance is running. You can raise SGA_TARGET online, without a restart, up to SGA_MAX_SIZE. But SGA_MAX_SIZE itself is fixed when the instance starts. To change it, you need a restart. So leave yourself a little room to grow.",
            "image": "/courses/oracle/memory/12.webp"
          },
          {
            "label": "The buffer cache",
            "heading": "The biggest pool: the buffer cache",
            "text": "Let's look at the pools one by one, starting with the biggest. The buffer cache holds copies of data blocks. When it's big enough, the blocks your shop uses all day, like popular products and recent orders, stay in memory, and most reads never touch the disk. When it's too small, blocks are pushed out, and read back from disk again a few seconds later. You'll often hear about the buffer cache hit ratio. Be careful with it. A 99% hit ratio can still hide a terrible query that reads millions of blocks. Oracle's advisor, which we'll see soon, is a much better guide.",
            "image": "/courses/oracle/memory/13.webp"
          },
          {
            "label": "The shared pool",
            "heading": "Parsed SQL and the dictionary",
            "text": "Next, the shared pool. It keeps parsed SQL and execution plans in the library cache, and facts about tables and users in the dictionary cache. If it's too small, Oracle keeps throwing plans away and hard parsing them again, which burns CPU. And when it can't find a big enough piece of free memory at all, you get the famous error, ORA-04031, unable to allocate shared memory. But here's an important tip. If an application builds a new SQL text for every customer, instead of using bind variables, no shared pool is ever big enough. Fix the SQL first, then size the pool.",
            "image": "/courses/oracle/memory/14.webp"
          },
          {
            "label": "The smaller pools",
            "heading": "Large, Java, streams, log, In-Memory",
            "text": "Now the smaller pools. The large pool is for big, one-off memory needs: RMAN backups and restores, parallel queries, and shared server sessions. Without it, those jobs would take memory from the shared pool. The Java pool is for Java code running inside the database. The streams pool is used by Data Pump and replication tools. The log buffer holds redo for a moment before the log writer saves it. Oracle sizes it for you, and you rarely need to touch it. And finally, there's the optional In-Memory area, which keeps tables in a column format for fast reports. It's sized on its own, with INMEMORY_SIZE, and it's not moved around by MMAN.",
            "image": "/courses/oracle/memory/15.webp"
          },
          {
            "label": "The PGA",
            "heading": "Private memory, shared budget",
            "text": "Now the private memory. Every PGA is private, but Oracle manages them together with one number, PGA_AGGREGATE_TARGET. It's the amount you'd like all PGAs to use in total. Watch what happens as the shop gets busy. A few sessions start sorting, and each gets a generous work area. Then the evening reports start, and many sessions sort at the same time. To stay near the target, Oracle gives each new work area less memory. Nobody is refused, but everyone gets a smaller desk. That's why it's called a target, not a limit.",
            "image": "/courses/oracle/memory/16.webp"
          },
          {
            "label": "When a sort fits",
            "heading": "The best case: optimal",
            "text": "Let's zoom into a single sort. Amara runs a report: all of today's orders, sorted by total. The rows arrive in the work area in her PGA. Here, the work area is big enough for all of them. So Oracle sorts them in memory, and sends them straight back. No disk at all. Oracle calls this an optimal execution, and it's what you want for nearly every sort.",
            "image": "/courses/oracle/memory/17.webp"
          },
          {
            "label": "When a sort doesn't fit",
            "heading": "Spilling to disk: one-pass and multi-pass",
            "text": "Now the same report on a busy evening, when the work area only has room for a third of the rows. Oracle fills the work area, sorts that piece, and writes it to the temporary tablespace on disk. Then the next piece, and the next. At the end, it reads the sorted pieces back from disk once, and merges them into the result. That's called a one-pass execution. It works, but every row went to disk and back. If the work area is so small that even the merge doesn't fit, Oracle has to go to disk and back again, and again. That's a multi-pass execution, and it can make a report many times slower. So a healthy PGA means almost all sorts are optimal, a few are one-pass, and multi-pass is close to zero.",
            "image": "/courses/oracle/memory/18.webp"
          },
          {
            "label": "The hard limit",
            "heading": "The safety net: pga_aggregate_limit",
            "text": "A target can be overshot. Some memory can't be shrunk, for example a PL/SQL program that loads a huge collection into memory. One runaway session could eat the whole server. That's why, since 12c, Oracle has a hard limit too: PGA_AGGREGATE_LIMIT. By default, it's the biggest of 2 GB, twice the target, or 3 MB for each process. Here, that's twice our target. If all the PGAs together go over the limit, Oracle steps in. It stops the sessions using the most memory that can't be shrunk, with the error ORA-04036. The rest of the database stays safe. If your server can't afford twice the target on top of the SGA, set the limit yourself.",
            "image": "/courses/oracle/memory/19.webp"
          },
          {
            "label": "Count your sessions",
            "heading": "The quiet memory: idle sessions",
            "text": "There's one more thing people forget: the number of sessions. Even a session that's doing nothing has a PGA, often a few megabytes, sometimes much more. Our shop's application servers open connection pools, and say together they keep 500 sessions open all day. 500 times even 10 MB is 5 GB, before a single sort runs. So when you size the PGA, count the sessions, not just the work. And if an application opens thousands of connections it never uses, the best fix is a smaller connection pool, not more memory.",
            "image": "/courses/oracle/memory/20.webp"
          },
          {
            "label": "Check what you have",
            "heading": "Your memory settings",
            "text": "Enough theory. Let's check a real database. Connect as a database administrator, and type SHOW PARAMETER target. Here are the memory lines. MEMORY_TARGET is 0, so automatic memory management is off. SGA_TARGET is 40 GB, and PGA_AGGREGATE_TARGET is 10 GB. That's automatic shared memory management, exactly what we planned. Next, SHOW PARAMETER sga_max_size tells you the ceiling, here 46 GB.",
            "image": "/courses/oracle/memory/21.webp"
          },
          {
            "label": "Check what you have",
            "heading": "What the SGA and PGA really use",
            "text": "Settings are one thing; real use is another. The view V$SGAINFO shows how the SGA is shared out right now: the buffer cache, the shared pool and the other pools. For the private side, V$PGASTAT shows the target, how much PGA is allocated right now, the highest it has ever been since startup, and the over-allocation count. If that count keeps growing, your target is too small for the workload, and Oracle can't keep its promise.",
            "image": "/courses/oracle/memory/22.webp"
          },
          {
            "label": "Oracle's advisors",
            "heading": "Ask Oracle: what if the SGA changed?",
            "text": "Now the best part. Oracle quietly runs experiments on your real workload, and keeps the results in advisor views. V$SGA_TARGET_ADVICE answers the question: what if the SGA were smaller or bigger? Each row is a possible size, and the estimated database time for the same work. Today, at 40 GB, that's 100. At 20 GB, everything would take 58% longer. At 50 GB, we'd save about 7%. And beyond 60 GB, almost nothing. The curve flattens out. That flat part is where extra memory is wasted. Our 40 GB is close to the bend, so it's a good size.",
            "image": "/courses/oracle/memory/23.webp"
          },
          {
            "label": "Oracle's advisors",
            "heading": "Ask Oracle: what if the PGA changed?",
            "text": "The PGA has its own advisor, V$PGA_TARGET_ADVICE. For each possible target, it estimates the cache hit percentage, which is how much sorting and hashing could be done in memory, and the over-allocation count. Read it like this: find the smallest target where the over-allocation count is zero, and the hit percentage stops climbing. Below 5 GB, Oracle couldn't even keep its promise. At 10 GB, we're at 97%, and doubling it would only add one more. So 10 GB is right for the shop. There are more advisors too, for the buffer cache and the shared pool on their own, and they're all read the same way.",
            "image": "/courses/oracle/memory/24.webp"
          },
          {
            "label": "Changing memory",
            "heading": "Change it safely",
            "text": "Suppose the advisors say we need more PGA. Before any change, take a copy of the parameter file, so you can always go back. CREATE PFILE FROM SPFILE writes a readable copy. Then, PGA_AGGREGATE_TARGET can change online. With SCOPE=BOTH, it changes right now, and it's saved in the spfile for the next restart. SGA_TARGET can also grow online, but only up to SGA_MAX_SIZE. And SGA_MAX_SIZE itself only takes effect after a restart, so you set it with SCOPE=SPFILE, and plan a restart. One change at a time, and watch the advisors again after a few days.",
            "image": "/courses/oracle/memory/25.webp"
          },
          {
            "label": "Huge pages on Linux",
            "heading": "Big memory needs big pages",
            "text": "On Linux, there's one more setting that matters a lot for big SGAs: huge pages. Normally, Linux hands out memory in tiny 4 KB pages. A 40 GB SGA is about 10 million of them, and Linux must keep a table entry for every one, in every process that uses the SGA. With hundreds of sessions, those tables alone can eat gigabytes, and the CPU spends time looking things up. Huge pages are 2 MB each. The same SGA needs only about 20,000. The tables shrink, the SGA is locked in memory, and it can never be swapped out. That's why production Oracle on Linux almost always uses huge pages.",
            "image": "/courses/oracle/memory/26.webp"
          },
          {
            "label": "Huge pages on Linux",
            "heading": "Turning huge pages on",
            "text": "Setting it up is a job for the Linux administrator and you together. You reserve enough huge pages for the whole SGA, plus a little spare. In Oracle, set USE_LARGE_PAGES to ONLY, so the instance refuses to start rather than quietly running without them. Oracle also recommends turning off transparent huge pages, a different Linux feature that causes memory delays for databases. Two things to remember. Huge pages only hold the SGA, never the PGA. And this is exactly why automatic memory management, with MEMORY_TARGET, doesn't fit big Linux servers: it can't use huge pages at all.",
            "image": "/courses/oracle/memory/27.webp"
          },
          {
            "label": "Standalone or pluggable?",
            "heading": "Memory in a container database",
            "text": "In our last video, we met standalone and pluggable databases. What changes for memory? In a standalone database, everything we've done today applies to one database. The whole SGA is its own. In a container database, you still size one SGA and one PGA target, at the container level, exactly the same way. But that memory is shared by all the pluggable databases inside. The root takes a little, and then the shop and the HR database use whatever they need from the rest.",
            "image": "/courses/oracle/memory/28.webp"
          },
          {
            "label": "Standalone or pluggable?",
            "heading": "Stopping a noisy neighbour",
            "text": "Sharing brings a new problem: the noisy neighbour. On sale day, the shop PDB grows and grows, and the HR database is squeezed out of the buffer cache. Since 12c Release 2, you can fix this inside each PDB. SGA_TARGET, set inside a PDB, is a cap: the shop can't use more than that. SGA_MIN_SIZE is a guarantee: HR always keeps at least that much. And PGA_AGGREGATE_TARGET and PGA_AGGREGATE_LIMIT can be set per PDB too. For this to work, the container must use SGA_TARGET, not MEMORY_TARGET. In a standalone database, there are no neighbours, so you never need these.",
            "image": "/courses/oracle/memory/29.webp"
          },
          {
            "label": "Putting it together",
            "heading": "Sizing Amara's shop, start to finish",
            "text": "Let's put it all together for Amara's shop. 64 GB of RAM, an online workload, about 500 sessions. Step one: keep about 13 GB for Linux and everything else. Step two: split the remaining 51 GB 80/20. SGA_TARGET, 40 GB, with SGA_MAX_SIZE a little higher for room to grow. PGA_AGGREGATE_TARGET, 10 GB, which also covers our 500 idle sessions. Step three: check the limit. Twice the target is 20 GB, and 40 plus 20 would leave only 4 GB for Linux. That's too tight, so we set PGA_AGGREGATE_LIMIT to 14 GB ourselves. Step four: huge pages for the 40 GB SGA. And step five: after a week of real work, read the advisors, and adjust.",
            "image": "/courses/oracle/memory/30.webp"
          },
          {
            "label": "Common mistakes",
            "heading": "Five ways to get it wrong",
            "text": "Before we finish, five common mistakes. One: giving almost all the RAM to the SGA, and leaving nothing for the PGA and the operating system. Two: forgetting that hundreds of idle sessions still use memory. Three: using MEMORY_TARGET on a big Linux server, and losing huge pages. Four: changing memory without first saving a copy of the parameter file, and then the instance won't start. And five: chasing a perfect buffer cache hit ratio, instead of reading the advisors and fixing slow SQL.",
            "caption": "All RAM to the SGA. Forgetting idle sessions. MEMORY_TARGET with huge pages. Changing without a pfile backup. Chasing the hit ratio."
          },
          {
            "label": "Coming from PostgreSQL?",
            "heading": "Same ideas, different knobs",
            "text": "If you watched our PostgreSQL series, here's how it maps. Oracle's buffer cache is like shared_buffers. But PostgreSQL also leans on the operating system's file cache, so shared_buffers usually starts around a quarter of RAM, while Oracle caches most data itself, and its SGA gets much more. A work area is like work_mem. The big difference is that work_mem is a fixed amount for each sort, while PGA_AGGREGATE_TARGET is one budget for all of them, and Oracle shares it out for you. And huge pages help both databases on Linux.",
            "caption": "Buffer cache = shared_buffers. Work area = work_mem. PGA target = one budget for every work area. Huge pages: both. Oracle caches most data itself; PostgreSQL also leans on the OS cache."
          },
          {
            "label": "Recap",
            "heading": "Size it, then measure",
            "text": "Let's recap. The SGA is one shared area, and the PGA is private memory for each session. Keep about 20% of RAM for the operating system, then split the rest: about 80/20 for online systems, nearer half and half for reports. On real servers, use SGA_TARGET and PGA_AGGREGATE_TARGET, and let MMAN move granules between the pools. The PGA target is a goal, the PGA limit is the safety net, so make sure it fits in your RAM. Use huge pages on Linux. In a container database, size the memory once for the container, and use caps and guarantees for noisy neighbours. And always let Oracle's advisors tell you where the next gigabyte should go.",
            "caption": "Keep about 20% for the OS. Online: 80/20 SGA/PGA. Use SGA_TARGET + PGA_AGGREGATE_TARGET. Set a sensible PGA limit. Huge pages on Linux. Read the advisors."
          }
        ]
      },
      {
        "n": 4,
        "slug": "huge-pages",
        "youtubeId": "hr5MiW_ou0k",
        "uploaded": "2026-12-22T19:17:16Z",
        "seconds": 1045,
        "title": "Oracle Huge Pages Explained: How to Configure HugePages on Linux, Step by Step",
        "description": "Why serious Oracle servers on Linux use huge pages, and how to set them up: page tables and the TLB, how many pages you need, memlock, vm.nr_hugepages, Transparent Huge Pages, USE_LARGE_PAGES, and how to check in the alert log that it all works.",
        "chapters": [
          [
            "0:00",
            "Welcome and today's plan"
          ],
          [
            "0:51",
            "A picture to keep in mind: the courier"
          ],
          [
            "1:25",
            "How Linux maps memory: pages and page tables"
          ],
          [
            "1:55",
            "The TLB"
          ],
          [
            "2:27",
            "The problem: a 40 GB SGA in 4 KB pages"
          ],
          [
            "2:57",
            "Page tables in every session"
          ],
          [
            "3:32",
            "Huge pages: 2 MB instead of 4 KB"
          ],
          [
            "3:56",
            "The TLB with huge pages"
          ],
          [
            "4:27",
            "Page tables shrink"
          ],
          [
            "4:49",
            "Four benefits"
          ],
          [
            "5:14",
            "Huge pages are for the SGA only"
          ],
          [
            "5:45",
            "Static huge pages vs Transparent Huge Pages (THP)"
          ],
          [
            "6:20",
            "Turning THP off: never or madvise"
          ],
          [
            "6:53",
            "AMM and huge pages do not mix"
          ],
          [
            "7:29",
            "How many huge pages: sga_max_size / 2 MB"
          ],
          [
            "8:00",
            "Every SGA on the server, and the 70% rule"
          ],
          [
            "8:33",
            "Step 1: check /proc/meminfo"
          ],
          [
            "8:57",
            "Step 2: memlock limits"
          ],
          [
            "9:28",
            "Step 3: vm.nr_hugepages and reboot"
          ],
          [
            "10:01",
            "Step 4: turn THP off"
          ],
          [
            "10:26",
            "Step 5: USE_LARGE_PAGES values"
          ],
          [
            "11:01",
            "TRUE with too few huge pages"
          ],
          [
            "11:31",
            "ONLY with too few huge pages: ORA-27137"
          ],
          [
            "11:54",
            "Setting ONLY and restarting"
          ],
          [
            "12:15",
            "Checking the alert log"
          ],
          [
            "12:50",
            "Checking /proc/meminfo and PageTables"
          ],
          [
            "13:13",
            "Too many huge pages: wasted memory"
          ],
          [
            "13:38",
            "Growing the SGA in the right order"
          ],
          [
            "14:11",
            "Standalone vs container database"
          ],
          [
            "14:43",
            "Worked example: a 64 GB server"
          ],
          [
            "15:24",
            "Five common mistakes"
          ],
          [
            "15:52",
            "Coming from PostgreSQL?"
          ],
          [
            "16:24",
            "Recap"
          ]
        ],
        "sections": [
          {
            "label": "Welcome back",
            "heading": "Huge pages: the setting big Oracle servers never skip",
            "text": "Hi, hello everyone, and welcome back to our Oracle Database series. In the memory video, we gave huge pages just one minute. Today, they get a whole video. On almost every serious Oracle server running on Linux, huge pages are switched on, and when they're missing, a busy database can waste gigabytes of RAM and a lot of CPU, without a single error message. By the end of this video, you'll understand why, and you'll be able to set them up yourself, step by step, and check that they really work."
          },
          {
            "label": "Today's plan",
            "heading": "Six steps to huge pages",
            "text": "Here's our plan. First, how Linux hands out memory in small pieces called pages. Second, the TLB, the CPU's little shortcut for finding them. Third, the problem this creates for a big SGA with hundreds of sessions. Fourth, what huge pages are, and why they help Oracle so much. Fifth, how to set them up on Linux, one step at a time. And sixth, how to check that they work, and the mistakes people make.",
            "image": "/courses/oracle/huge-pages/02.webp"
          },
          {
            "label": "A picture to keep in mind",
            "heading": "A courier and an address book",
            "text": "Picture a courier delivering parcels in a huge city. To find each address, the courier uses an address book. If the book has one entry for every single house, it's enormous, and looking things up is slow. The courier keeps a small notebook of recent addresses, but it only has room for a few, so most lookups go back to the big book. Now imagine an address book with one entry per street instead. It's tiny, and the few streets you deliver to fit in the notebook. That's the whole idea of huge pages. Houses are normal 4 KB pages. Streets are 2 MB huge pages.",
            "image": "/courses/oracle/huge-pages/03.webp"
          },
          {
            "label": "How Linux maps memory",
            "heading": "Every address goes through a page table",
            "text": "Let's see what really happens. An Oracle server process never sees physical memory directly. It works with virtual addresses, its own private map. Linux cuts physical RAM into pages, normally 4 KB each. For every page a process uses, Linux keeps an entry in that process's page table, which says: this virtual page lives at that physical spot. So every time Oracle reads a block in the buffer cache, the CPU has to translate the address first, through the page table.",
            "image": "/courses/oracle/huge-pages/04.webp"
          },
          {
            "label": "The CPU's shortcut",
            "heading": "The TLB remembers recent translations",
            "text": "Walking the page table for every single memory access would be far too slow. So the CPU keeps a tiny cache of recent translations, called the translation lookaside buffer, or TLB. If the translation is in the TLB, that's a hit, and it's almost free. If it isn't, that's a miss, and the CPU has to walk the page table in memory, which costs time on every miss. The catch is size. A TLB only holds a couple of thousand entries. With 4 KB pages, that covers only about 8 MB of memory.",
            "image": "/courses/oracle/huge-pages/05.webp"
          },
          {
            "label": "The problem",
            "heading": "A 40 GB SGA in 4 KB pieces",
            "text": "Now think about Amara's shop database, with a 40 GB SGA. Cut into 4 KB pages, that's about 10.5 million pages. A TLB that covers 8 MB can't even begin to cover 40 GB. So when sessions jump around the buffer cache, almost every new block means a TLB miss, and a page table walk. Each miss is small, but on a busy server they happen billions of times. That's CPU time spent finding memory, instead of running your SQL.",
            "image": "/courses/oracle/huge-pages/06.webp"
          },
          {
            "label": "The problem",
            "heading": "Every session builds its own map",
            "text": "There's a second, bigger problem. The SGA is shared memory, but page tables are not shared. Every dedicated server process keeps its own page table entries for the parts of the SGA it touches. Each entry is eight bytes, so mapping the whole 40 GB SGA takes about 80 MB, for one process. Now multiply by 500 sessions. In the worst case, that's up to 40 GB of page tables, just to describe the same SGA again and again. On a 64 GB server, that pushes Linux into swapping, and everything slows to a crawl.",
            "image": "/courses/oracle/huge-pages/07.webp"
          },
          {
            "label": "The fix",
            "heading": "Huge pages: 2 MB instead of 4 KB",
            "text": "Huge pages fix both problems at once. On most Intel and AMD servers, a huge page is 2 MB, the same as 512 normal pages. Now the same 40 GB SGA needs only about 20,000 pages, instead of 10.5 million. That's 512 times fewer entries. Linux can also use 1 GB huge pages, but for Oracle, 2 MB is the normal choice.",
            "image": "/courses/oracle/huge-pages/08.webp"
          },
          {
            "label": "The fix",
            "heading": "The TLB now covers gigabytes",
            "text": "Watch what happens to the TLB. With 4 KB pages, its couple of thousand entries covered about 8 MB, and the page table had over 10 million entries for the SGA. Switch to huge pages, and each TLB entry now covers 2 MB. The same TLB covers about 4 GB, and the page table shrinks to about 20,000 entries. Far fewer misses, and when a miss does happen, the walk is shorter. Less CPU is spent finding memory, and more is spent on your queries.",
            "image": "/courses/oracle/huge-pages/09.webp"
          },
          {
            "label": "The fix",
            "heading": "Page tables shrink from gigabytes to megabytes",
            "text": "And the page tables? With huge pages, each process needs about 20,000 entries for the whole SGA, which is about 160 KB, instead of 80 MB. 500 sessions now need about 80 MB in total, instead of up to 40 GB. The swapping stops, and the memory goes back to where it belongs: the SGA, the PGA, and the operating system.",
            "image": "/courses/oracle/huge-pages/10.webp"
          },
          {
            "label": "The fix",
            "heading": "Four reasons Oracle loves huge pages",
            "text": "Let's sum up the benefits. One: fewer TLB misses, because each entry covers 2 MB. Two: tiny page tables, even with hundreds of sessions. Three: huge pages are locked in memory, so Linux never swaps the SGA out to disk. And four: less work for the kernel, because it has 20,000 pages to look after instead of 10 million. Together, that means steadier performance, especially on servers with a big SGA and many connections.",
            "image": "/courses/oracle/huge-pages/11.webp"
          },
          {
            "label": "Who can use them",
            "heading": "Huge pages are for the SGA only",
            "text": "One important detail. Huge pages are set aside as a separate pool, when the server boots. Only shared memory can use that pool, which for Oracle means the SGA. The PGA, the operating system, and every other program use normal pages. So every huge page you reserve is taken away from everything else, whether Oracle uses it or not. Reserve too few, and part of the SGA misses out. Reserve too many, and that memory just sits there, wasted. We'll size it exactly in a moment.",
            "image": "/courses/oracle/huge-pages/12.webp"
          },
          {
            "label": "Two kinds of huge pages",
            "heading": "Static huge pages vs Transparent Huge Pages",
            "text": "Linux has two kinds of huge pages, and people mix them up all the time. Static huge pages, also called HugeTLB pages, are reserved once at boot. You choose exactly how many, and Oracle puts its SGA in them. Transparent Huge Pages, or THP, are different. The kernel builds them and splits them on the fly, in the background, mainly for private memory. For databases, that background work can cause sudden pauses and odd memory use. So Oracle's advice is simple: use static huge pages for the SGA, and turn transparent huge pages off.",
            "image": "/courses/oracle/huge-pages/13.webp"
          },
          {
            "label": "Two kinds of huge pages",
            "heading": "Turning THP off: check your kernel",
            "text": "Exactly how you turn transparent huge pages off depends on your kernel. On Red Hat, and on Oracle Linux with older kernels, the usual setting is transparent_hugepage=never, on the kernel command line, followed by a reboot. On Oracle Linux with the Unbreakable Enterprise Kernel, release 7 or later, Oracle's own guide recommends madvise instead, which means only programs that ask for them get transparent huge pages, and the Oracle preinstall package sets that for you. Either way, read the install guide for your exact release.",
            "image": "/courses/oracle/huge-pages/14.webp"
          },
          {
            "label": "Memory modes",
            "heading": "AMM and huge pages do not mix",
            "text": "Remember the three ways to manage memory from the memory video? This is where that choice matters. With automatic memory management, AMM, you set MEMORY_TARGET, and Oracle builds the SGA from files in /dev/shm. Those files can't use huge pages. So with AMM, you get no huge pages at all. With automatic shared memory management, ASMM, you set SGA_TARGET and PGA_AGGREGATE_TARGET. The SGA is normal shared memory, and it fits perfectly in the huge page pool. That's why big Linux servers use ASMM.",
            "image": "/courses/oracle/huge-pages/15.webp"
          },
          {
            "label": "How many do you need?",
            "heading": "Size the pool for sga_max_size",
            "text": "So how many huge pages do you need? The rule is simple. Divide the SGA by the huge page size. But use SGA_MAX_SIZE, not SGA_TARGET, because on Linux Oracle creates the whole SGA up to its maximum when it starts. Amara's shop has SGA_MAX_SIZE of 44 GB. 44 GB divided by 2 MB is 22,528 pages. Add a few extra for safety, and we'll reserve 22,600.",
            "image": "/courses/oracle/huge-pages/16.webp"
          },
          {
            "label": "How many do you need?",
            "heading": "Add up every SGA on the server",
            "text": "If more than one instance runs on the server, add them all up. Every database instance has its own SGA, and if you use Automatic Storage Management, the ASM instance has a small SGA of its own too. The pool must hold the sum of all of them, plus a little extra. And here's a safety check from Oracle's own install guide: keep at least 30% of the RAM for normal pages, so don't reserve more than about 70% as huge pages. Our 22,600 pages is about 44 GB, just under 70% of 64 GB.",
            "image": "/courses/oracle/huge-pages/17.webp"
          },
          {
            "label": "Set them up: step 1",
            "heading": "Look before you change",
            "text": "Time to set it up. Log in to the server, and first, look at what you have. Running grep Huge /proc/meminfo shows the huge page counters. HugePages_Total is 0, so none are reserved yet, and Hugepagesize is 2,048 KB, which is 2 MB. Then check transparent huge pages. The word in square brackets is the active setting. Here it says always, so they're on, and we'll need to change that too.",
            "image": "/courses/oracle/huge-pages/18.webp"
          },
          {
            "label": "Set them up: step 2",
            "heading": "Let Oracle lock the memory",
            "text": "Step two: memory lock limits. Huge pages are locked in memory, so the oracle user must be allowed to lock that much. As root, edit limits.conf, in /etc/security, and add a soft and a hard memlock line for the oracle user, in kilobytes. It must be at least as big as the huge page pool. Oracle's install guide gives this exact example for a 64 GB server, about 90% of the RAM. Log in again as oracle, and ulimit -l shows the new value.",
            "image": "/courses/oracle/huge-pages/19.webp"
          },
          {
            "label": "Set them up: step 3",
            "heading": "Reserve the pool with vm.nr_hugepages",
            "text": "Step three: reserve the pool. Create a small file in /etc/sysctl.d, with one line: vm.nr_hugepages = 22600. Then reboot. You can apply it without a reboot, but on a server that has been running for a while, memory is broken into small pieces, and Linux may not find enough free 2 MB blocks. A reboot reserves the pages first, before anything else grabs the memory. After the reboot, HugePages_Total shows 22,600, all of them free, waiting for Oracle.",
            "image": "/courses/oracle/huge-pages/20.webp"
          },
          {
            "label": "Set them up: step 4",
            "heading": "Turn THP off",
            "text": "Step four: transparent huge pages. On a Red Hat-style system with an older kernel, add transparent_hugepage=never to the kernel command line. The grubby tool does that for every installed kernel. Reboot, and check the file again. Now the square brackets are around never. On Oracle Linux with release 7 of the Unbreakable Enterprise Kernel or later, use madvise instead, as we saw. You can do this step together with step three, and reboot just once.",
            "image": "/courses/oracle/huge-pages/21.webp"
          },
          {
            "label": "Set them up: step 5",
            "heading": "Tell Oracle what to do: USE_LARGE_PAGES",
            "text": "Step five is inside Oracle. The parameter USE_LARGE_PAGES decides what the instance does at startup. TRUE is the default on most systems: use huge pages if there are any, and put the rest of the SGA in normal pages. ONLY means all of the SGA must fit in huge pages, or the instance refuses to start, and that's what Oracle recommends for steady performance. AUTO asks Linux for more huge pages at startup when there aren't enough. AUTO_ONLY does the same, but fails if it can't get them all, and it's the default on Exadata. And FALSE means never use them.",
            "image": "/courses/oracle/huge-pages/22.webp"
          },
          {
            "label": "TRUE or ONLY?",
            "heading": "Too few huge pages with TRUE",
            "text": "Why does Oracle prefer ONLY? Imagine someone grows the SGA, but forgets the huge pages. The pool has 18,000 pages, and the SGA needs 22,500. With TRUE, the instance starts happily. It fills every huge page, and quietly puts the rest of the SGA in normal pages. Nothing fails. But part of the SGA now has all the old problems, and the database is slower, with no error to tell you why. The only clue is a warning in the alert log.",
            "image": "/courses/oracle/huge-pages/23.webp"
          },
          {
            "label": "TRUE or ONLY?",
            "heading": "Too few huge pages with ONLY",
            "text": "Now the same mistake with ONLY. The instance looks at the pool, sees that the SGA won't fit, and refuses to start, with ORA-27137: unable to allocate large pages. That sounds worse, but it's actually better. You find the problem straight away, during a planned restart, instead of weeks later as a mystery slowdown. Fix the pool, start again, and the whole SGA is in huge pages.",
            "image": "/courses/oracle/huge-pages/24.webp"
          },
          {
            "label": "Set them up: step 5",
            "heading": "Set ONLY and restart",
            "text": "So, connect as a database administrator, and set USE_LARGE_PAGES to ONLY, in the spfile. It's a static parameter, so it needs a restart. Before you restart, check that SGA_TARGET and SGA_MAX_SIZE are what you expect, and that MEMORY_TARGET is 0. Then shut it down, and start it up again. If the database opens, the whole SGA is in huge pages.",
            "image": "/courses/oracle/huge-pages/25.webp"
          },
          {
            "label": "Check it worked",
            "heading": "The alert log tells the truth",
            "text": "Now prove it. Every time the instance starts, Oracle writes a small table to the alert log, showing which page sizes it used for the SGA. Search for \"Supported system pagesize\". The 4 KB line shows only a handful of pages, for tiny bits of memory. The 2 MB line is the one that matters. Expected pages and allocated pages should match. If allocated is lower, part of the SGA is in normal pages. On older versions, look for the \"Large Pages Information\" section instead, which ends with a recommendation if more pages are needed.",
            "image": "/courses/oracle/huge-pages/26.webp"
          },
          {
            "label": "Check it worked",
            "heading": "And on the Linux side",
            "text": "Then look from the Linux side. After startup, HugePages_Free has dropped, because the SGA is now sitting in the pool. If some pages show as reserved, Oracle has claimed them but not touched them yet; they're still Oracle's. What you don't want is lots of free pages that nobody uses. And finally, grep PageTables. With huge pages in place, the page tables stay small, even with hundreds of sessions connected.",
            "image": "/courses/oracle/huge-pages/27.webp"
          },
          {
            "label": "Wasted memory",
            "heading": "Too many huge pages",
            "text": "The opposite mistake is just as common. Someone shrinks the SGA, or moves a database to another server, and forgets the pool. Now thousands of huge pages sit free. The PGA can't use them, and neither can Linux or any other program. Here, more than 6,000 pages, about 12 GB, are simply wasted, while the PGA might be short of memory. So whenever the SGA changes, the huge page pool changes with it.",
            "image": "/courses/oracle/huge-pages/28.webp"
          },
          {
            "label": "Changing the SGA later",
            "heading": "Grow the SGA in the right order",
            "text": "So when Amara's shop grows, and the SGA needs to grow too, do it in the right order. First, work out the new number of huge pages from the new SGA_MAX_SIZE. Second, raise vm.nr_hugepages, and the memlock limit if needed. Third, reboot, or apply the setting live if enough memory is free. Fourth, raise SGA_MAX_SIZE and SGA_TARGET in the spfile. And fifth, restart the database, and check the alert log. With USE_LARGE_PAGES set to ONLY, getting this order wrong shows up at once, instead of hiding.",
            "image": "/courses/oracle/huge-pages/29.webp"
          },
          {
            "label": "Standalone or pluggable?",
            "heading": "Huge pages in a container database",
            "text": "Does any of this change for pluggable databases? Not much. A standalone database has one SGA, so you size the pool for its SGA_MAX_SIZE. A container database also has just one SGA, shared by all its pluggable databases. So you size the pool once, for the container. Adding a new PDB doesn't need more huge pages, as long as the container's SGA stays the same. The caps and guarantees you set inside each PDB just share out memory that's already in huge pages.",
            "image": "/courses/oracle/huge-pages/30.webp"
          },
          {
            "label": "Putting it together",
            "heading": "Huge pages for Amara's shop, start to finish",
            "text": "Let's put it all together for Amara's shop. 64 GB of RAM, SGA_TARGET 40 GB, SGA_MAX_SIZE 44 GB. One: the pool is 44 GB divided by 2 MB, plus a little, so 22,600 huge pages, just under 70% of the RAM. Two: memlock for the oracle user, about 90% of the RAM. Three: transparent huge pages off, or madvise on the newest Oracle Linux kernels. Four: reboot. Five: USE_LARGE_PAGES = ONLY, and restart the database. And six: check the alert log, and /proc/meminfo. That's it. Do it once, properly, and the shop runs smoother every single day.",
            "image": "/courses/oracle/huge-pages/31.webp"
          },
          {
            "label": "Common mistakes",
            "heading": "Five ways to get it wrong",
            "text": "Before we finish, five common mistakes. One: using MEMORY_TARGET, and wondering why huge pages are never used. Two: sizing the pool for SGA_TARGET, when Oracle needs SGA_MAX_SIZE. Three: forgetting the memlock limit, so Oracle can't lock the pages. Four: leaving transparent huge pages switched on where your guide says never. And five: changing the SGA, and forgetting to change the pool with it, so pages are either missing or wasted.",
            "caption": "MEMORY_TARGET with huge pages. Sizing for sga_target, not sga_max_size. Forgetting memlock. Leaving THP on. Changing the SGA but not the pool."
          },
          {
            "label": "Coming from PostgreSQL?",
            "heading": "Same pages, similar switch",
            "text": "If you watched our PostgreSQL series, this will feel familiar. PostgreSQL has a setting called huge_pages, with three values. The default, \"try\", uses huge pages if it can, just like TRUE in Oracle. \"on\" refuses to start without them, just like ONLY. And \"off\" never uses them. The Linux side is exactly the same: vm.nr_hugepages, and transparent huge pages off. The only difference is what you size the pool for: shared_buffers and PostgreSQL's other shared memory, instead of the SGA.",
            "caption": "huge_pages = try is like TRUE. huge_pages = on is like ONLY. huge_pages = off is like FALSE. Size the pool for shared_buffers and friends."
          },
          {
            "label": "Recap",
            "heading": "Fewer, bigger pages, steadier Oracle",
            "text": "Let's recap. Linux normally maps memory in 4 KB pages, so a big SGA needs millions of page table entries in every session, and the CPU's TLB can't keep up. Huge pages are 2 MB, 512 times fewer entries, locked in RAM, and never swapped. Size the pool for SGA_MAX_SIZE, for every instance on the server, and keep at least 30% of the RAM in normal pages. Use ASMM, not AMM. Set the memlock limit, deal with transparent huge pages, and reboot. Set USE_LARGE_PAGES to ONLY. And always check the alert log after a restart.",
            "caption": "4 KB pages = millions of entries and TLB misses. 2 MB huge pages = 512x fewer. Pool = sga_max_size / 2 MB. ASMM, not AMM. THP off. USE_LARGE_PAGES = ONLY. Check the alert log."
          }
        ]
      }
    ]
  }
];
