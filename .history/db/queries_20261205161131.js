const pool = require("./pool");;
async function getAllUsers() {
const {rows}= await pool.query("SELECT * FROM usernames");
return rows;

}
async function insertUsername(username){
  await pool.query("INSERT INTO usernames (username) VALUES ($1)",[username]);
}
module.exports = {
  getAllUsers,
  insertUsername
};
async function getMessages(){
  const {rows}= await pool.query("SELECT * FROM messages");
  return rows;
}
async function insertMessage(user,text){
  await pool.query("INSERT INTO messages (name,message) VALUES ($1,$2)",[user,text]);
}
async function getFilteredMessages(search){
  const {rows}= await pool.query("SELECT * FROM messages WHERE name ILIKE $1 OR message ILIKE $1",['%'+search+'%']);
  return rows;
}
module.exports = {
  getAllUsers,
  insertUsername,
  getMessages,
  insertMessage,
  getFilteredMessages
};