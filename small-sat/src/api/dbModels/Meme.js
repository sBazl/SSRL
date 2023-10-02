const mongoose = require('mongoose');

const MemeSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true,
    },
    author : {
        type: String
    }
    
});


//model creation

module.exports = Meme = mongoose.model('Meme', MemeSchema);