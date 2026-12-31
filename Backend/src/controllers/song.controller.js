const NodeID3 = require("node-id3");
const uploadFile = require("../storage/services");
const songModel = require("../models/song.mode");

async function songUpload(req, res) {
   const songFileName = req.file.originalname
    const tags = NodeID3.read(req.file.buffer);
    const {mood} = req.query
    const [songUrl, posterUrl] = await Promise.all([
        uploadFile(req.file.buffer,songFileName),
        uploadFile(tags.image.imageBuffer,songFileName)
    ]);

    const song = await songModel.create({
        title:tags.title,
        songUrl: songUrl.url,
        posterUrl: posterUrl.url,
        mood:mood
    });

    res.status(201).json({
        message: "Song Uploaded",
        song
    });
}

async function getSong(req,res){
    const {mood} = req.query

    if(!mood){
        return res.status(404).json({
            message:"NO mood is define"
        })
    }

    const song = await songModel.find({
        mood
    })

    if(!song){
        return res.status(404).json({
            message:"Song not found based on that mood"
        })
    }

    return res.status(200).json({
        message:"Fetch Songs",
        song
    })

}

module.exports = {
    songUpload,
    getSong
};