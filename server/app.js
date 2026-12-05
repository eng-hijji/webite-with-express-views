const express = require('express');
const path = require('path');
const { getAllUsers, getMessages, insertUsername, insertMessage, getFilteredMessages } = require('../db/queries');
const app = express();

const port = 3000;
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');
const messages = [
  { text: "Hi there!", user: "Amando", added: new Date() },
  { text: "Hello World!", user: "Charles", added: new Date() }
];
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const messages = search ? await getFilteredMessages(search) : await getMessages();
    res.render('index', { messages, search });
  } catch (error) {
    next(error);
  }
});

app.get('/new', (req, res) => {
  res.render('form');
});

app.post('/new', async (req, res) => {
  const { user, text } = req.body;
  // here the name attributes of the input fields in the form are used to access the values entered by the user

  await insertMessage(user,text);
  res.redirect('/');
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
