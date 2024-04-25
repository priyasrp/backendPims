const express = require('express');
const app = express();
const db = require('./db');

app.set('view engine', 'ejs');

const PORT = process.env.port || 3000;
const routes = require('./routes/web');


app.use(express.json());
db.connect();
app.use('/',routes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});