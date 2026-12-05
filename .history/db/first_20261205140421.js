const {Client} =require('pg');
const SQL=`
CREATE TABLE IF NOT EXISTS usernames(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
username VARHAR(255)
);
INSERT INTOO usernames(username) values ('Bryan'),
  ('Odin'),
  ('Damon');
`;
async function main(){
  console.log("seeding");
  const client =new Client({
    connectionString:"postgresql://<role_name>:<role_password>@localhost:5432/top_users"
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done")

}
main();