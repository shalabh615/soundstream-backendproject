const usermodel=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt= require('bcryptjs')


async function registeruser(req,res){
    const {username,email,password,role="user"}=req.body

    const useralreadyexist= await usermodel.findOne({
        $or:[
            {username},
            {email}
    ]
    })
    if (useralreadyexist)
    {
        return res.status(409).json({message:"user already exist"})
    }

    const hash= await bcrypt.hash(password,10) 

    const user = await usermodel.create({
        username,
        email,
        password: hash ,
        role
    })

    const token = jwt.sign({
        id:user._id,
        role:user.role

    },process.env.JWT_SECRET)

    res.cookie('token',token)
    return res.status(201).json({
    message:"user regis.. successfully",

    user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role

    }
    })

}

async function loginuser(req,res){

    const { username , email,password}=req.body 

    const user =await usermodel.findOne({
       $or :[
        {username},
        {email}
       ] 
    })
    if(!user){
        return res.status(401).json({message : "invaild user"})
    }

    const ispassvalid= await bcrypt.compare(password,user.password)

    if(!ispassvalid){
        return res.status(401).json({message:"invalid password"})
    }

    const token = jwt.sign({
        id:user._id,
        role:user.role

    },process.env.JWT_SECRET)
   res.cookie("token",token )

   res.status(200).json({
    message:"login successfully",
    user:
    {
        id:user._id,
        username: user.username,
        email:user.email,
        role :user.role
    }
   })

}

async function logoutuser(req,res){
    res.clearCookie("token")
    res.status(200).json({message:"user logout successfully"})
}
module.exports={registeruser,loginuser,logoutuser}

