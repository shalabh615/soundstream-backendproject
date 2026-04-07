const mongoose = require("mongoose")


const musicschema = new mongoose.Schema({

    uri:{
     type: String,
     require: true
    },
    title:{
     type: String,
     require: true
    },
    artist:{
        type:String,
        ref: 'user',
        require:true
    }

    
})
const musicmodel = mongoose.model("music",musicschema)

module.exports=musicmodel;

