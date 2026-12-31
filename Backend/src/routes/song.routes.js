const express = require('express')

const songRouter = express.Router()
const songController = require("../controllers/song.controller")
const upload = require("../middleware/multer.middleware")

songRouter.post("/",upload.single("song"),songController.songUpload)
songRouter.get("/",songController.getSong);

module.exports = songRouter