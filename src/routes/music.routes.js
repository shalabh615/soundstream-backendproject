const express= require("express")
const musicController=require('../controllers/music.controller')
const router = express.Router()
const multer=require("multer")
const authmiddleware=require("../middlewares/auth.middleware")
 const upload=multer({
   storage:multer.memoryStorage()
 })


router.post('/upload',authmiddleware.authartist,upload.single("music"),musicController.createmusic)
router.post('/album',authmiddleware.authartist,musicController.createalbum)

router.get('/',authmiddleware.authUser, musicController.getallmusics)
router.get('/albums',authmiddleware.authUser,musicController.getallalbums)
router.get('/albums/:albumId',authmiddleware.authUser,musicController.getalbumbyId)

module.exports=router