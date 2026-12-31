const mongoose = require('mongoose')

const songSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,"song title must be required"]
    },
    songUrl:{
        type:String,
        required:[true,"Song url must be needed"]
    },
    posterUrl:{
        type:String,
        required:[true,"Poster Url must be required"]
    },
    mood: {
        type: String,
        enum: ["sad", "happy", "surprised"],
        required: [true, "Song mood is required"]
    }
})


const songModel = mongoose.model("song",songSchema)


module.exports = songModel