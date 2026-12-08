const User = require("../models/user")
const dotenv = require("dotenv")
const jwt = require("jsonwebtoken")
dotenv.config()

const {PutObjectCommand}=require('@aws-sdk/client-s3')
const crypto=require('crypto')
const s3=require('../config/s3')
const {GetObjectCommand}=require('@aws-sdk/client-s3')
const{getSignal}=require('@aws-sdk/s3-request-presigner')

const getUsers=async(req,res)=>
{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"users data has been fetched succesfully",
            data:users 
        })
    }
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:"failed to get users data",
            data:error
        })
    }
}

const getuserbyId = async (req, res) =>{
    try{
        const userdata = await User.findById(req.user.id).select("-password");
        
        res.status(200).json({
            success: true,
            message: "data fetched successfully",
            data: userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

const updateprofile=async (req,res,next)=>{
    try{
        const {id,email,name,age}=req.body
        const update={}

        if(id!==undefined) {
            return res.status(400).json({
                success:false,
                message:'need id to update'
            })
        }

        if(email!==undefined) update.email=email
        if(name!==undefined) update.name=name
        if(age!==undefined) update.age=age
        
        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:'the user details are undefined'
            })
        }

        console.log(update)

        const updateduser= await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        return res.status(200).json({
            success:true,
            message:"profile updated successfully",
            data:updateduser
        })

    }
    catch(error)
    {  
        if(error.code===11000)
        {
            return res.status(409).json({
                success:false,
                message:'the mongodb error'
            })
        }

       console.log("AUTH ERROR:", error.message)

    }
}

const uploadProfilePhoto=async(req,res)=>
{
    try{
        if(!req.file)
        {
            return res.status(400).json({
                success:false
            })
        }
    }
    catch{

    }
}

module.exports={getUsers,getuserbyId,updateprofile,uploadProfilePhoto}