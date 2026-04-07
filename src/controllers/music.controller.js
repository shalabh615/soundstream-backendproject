const musicmodel=require('../models/music.model')
const {uploadfile}=require('../services/storage.services')
const albummodel =require('../models/album.model')
const jwt=require('jsonwebtoken')

async function createmusic(req,res){
    const {title}=req.body
    const file =req.file

    const result =await uploadfile(file.buffer.toString('base64'))
    const music =await musicmodel.create({
        uri:result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
    message:"music created successfully",
    music:{
        id:music._id,
        uri:music.uri,
        title:music.title,
        artist:music.artist
    }
})}
async function createalbum(req,res){
  
   const {title ,musics}=req.body
   
   const album=await albummodel.create({
    title,
    musics :musics,
    artist:req.user.id
   })

   res.status(201).json({
    message:"album created",
    album:{
        id:album._id,
        title:album.title,
        artist:album.artist,
        musics:album.musics

    }
   })
  
}

async function getallmusics(req,res){
    const musics = await musicmodel.find().populate('artist', ' username email')

    res.status(200).json({
        message:" music fetched successfully",
        music:musics
    })

    
}

async function getallalbums(req,res){
    const albums = await albummodel.find().select("title artist").populate("artist", "username email")
    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    })
}

async function getalbumbyId(req, res) {

    const albumId = req.params.albumId;

    const album = await albummodel.findById(albumId).populate("artist", "username email").populate("musics")

    return res.status(200).json({
        message: "Album fetched successfully",
        album: album,
    })

}

module.exports={createmusic, createalbum, getallmusics, getallalbums, getalbumbyId}