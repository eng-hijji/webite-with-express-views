const {Client} =require('pg');
const SQL=`
CREATE TABLE IF NOT EXISTS usernames(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
username VARHAR(255)
);
INSERT INTOO usernames(username) values ('Bryan'),
  ('Odin'),
  ('Damon');
`