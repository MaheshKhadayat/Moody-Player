const mongoose = require('mongoose')

const SongsSchema = new mongoose.Schema({
    title:String,
    artist:String,
    mood:String,
    url:String,
})

const SongModel = mongoose.model('Song',SongsSchema)

module.exports = SongModel