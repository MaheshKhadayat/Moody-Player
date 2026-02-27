const express = require('express')
const router = express.Router()
const multer = require('multer')
const uploadFile = require('../services/storage.service')
const SongModel = require('../Models/Songs.model')

const upload = multer({storage:multer.memoryStorage(),limits: { fileSize: 50 * 1024 * 1024 },})


router.post('/',upload.single("url"),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)

    const fileData = await uploadFile(req.file)
    
    const Song = await SongModel.create({
        title:req.body.title,
        artist:req.body.artist,
        mood:req.body.mood,  
        url:fileData.url,
    })

    console.log(fileData)
    res.status(201).json({
        message : "song added sucessfully",
        songs : Song
    })
})

router.get('/',async(req,res)=>{
    const {mood} = req.query
    const songs = await SongModel.find({
        mood:mood
    })

    res.status(200).json({
        message:"Songs fetched sucessfully",
        Songs : songs,
    })
})


module.exports = router