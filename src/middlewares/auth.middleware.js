const jwt = require ("jsonwebtoken")

async function authartist(req,res,next){
    const token = req.cookies.token
    if (!token){
        return res.status(401).json({message :"unauthorized"})
      }
      try{
      decoded= jwt.verify(token,process.env.JWT_SECRET)
       if (decoded.role!= "artist"){
        return res.status(403).json({ message:"you do not have access to create album" })
       }
       req.user=decoded;
       next();
    }
       catch(error){
        console.log(error)
        return res.status(401).json({message:"incorrect token"})
      }
}

async function authUser(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        res.status(401).json({ message: "Unauthorized" })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "user") {
            return res.status(403).json({ message: "You don't have access" })
        }

        req.user = decoded;

        next()


    } catch (err) {
        console.log(err);
        return res.status(401).json({ message: "Unauthorized" })
    }

}



module.exports={authartist, authUser}