//imports
const express = require('express');
const mongoose = require('mongoose')
const cors = require('cors');
const port = 9000;

const bodyParser = require('body-parser')

//server set up
const app = express();
app.get('/', (req, res) => res.send('Hello world!'));

// app.listen(port, () => console.log(`Server running on port ${port}`));
app.use(cors())

//reading/parsing requests
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.json({extended:false}));


//db connection
app.use(cors({origin:true, credentials:true}));

const db_address ='mongodb+srv://sbaz:ssrl@cluster0.ww7nez4.mongodb.net/?retryWrites=true&w=majority';

mongoose.connect(db_address, {
    useUnifiedTopology: true,
    useNewUrlParser: true,
}
)
.then(() => {
    app.listen(port)
    console.log(`MongoDB Connected...`);
})
.catch(err => {
    console.log(`Error in DB Connection ${err}`);
});

//server routes

const memes = require('./meme');
app.use('/memes', memes);


module.exports = app;
