const mongoose=require("mongoose")

async function connectdb(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database is connected ")
    }
    catch(error){
        console.log("database connection error ",error)
    }
}
module.exports=connectdb