CREATE KEYSPACE hello WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
CREATE TABLE hello.greeting (id int PRIMARY KEY, message text);
INSERT INTO hello.greeting (id, message) VALUES (1, 'Hello, world!');
SELECT message FROM hello.greeting WHERE id = 1;
