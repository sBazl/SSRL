const express = require('express');
const router = express.Router();


const Meme = require('./dbModels/Meme');
router.get('/',(req,res) => {res.send('testing get / ')});


router.get('/memes',(req,res) => {
    Meme.find()
        .then((meme) => res.json(meme))
        .catch((err) => res.status(404).json({err} 
        ));
});

router.post('/new/meme',(req,res) => {
    Meme.create(req.body)
    .then((meme) => res.json({msg:'success!'}))
    .catch((err) => res.status(400).json({error:'unable to add this item'}));   
});

module.exports = router;