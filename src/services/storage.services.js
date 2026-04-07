const { default: ImageKit } = require("@imagekit/nodejs")
const {imagekit}=require("@imagekit/nodejs")

const imagekitclient=new ImageKit({
    privateKey:process.env.IMAGE_KIT_PRIVATEKEY,
})
async function uploadfile(file){
    const result =await imagekitclient.files.upload({
        file,
        fileName:"music"+Date.now(),
        folder:"complete_backend/music"
    })
    return result
}

module.exports={uploadfile}