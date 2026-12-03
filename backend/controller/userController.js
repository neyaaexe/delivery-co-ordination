const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt =require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const registerUser = async(req,res)=>
{
    try{
        const{name,email,password,age,role}=req.body

        const hashedPassword = await bcrypt.hash(password, 10)

        const data = new User({
            name,
            email,
            password:hashedPassword,
            age,
            role
        })

        const existingemail=await User.findOne({email})

        console.log(existingemail)

        if(existingemail)
        {
            return res.status(409).json({
                success:false,
                message:"the user already exists",
                data:email
            })
        }

        await data.save()

        console.log("data saved successfully")

        res.status(200).json({
            success:true,
            message:"registered successfully and the data is stored successfully",
            data:data
        })

    }
    catch(error){
        if(error.name === 'ValidationError')
        {
            res.status(400).json({
                success:false,
                message:"validation error",
                data:error.message
            })
        }
        if(error.code === 11000)
        {
            res.status(409).json({
                success:false,
                message:"duplicate key error",
                data:error.keyValue
            })
        }
        res.status(500).json({
            success:false,
            message:"registration failed",
            data:error
        })
    }
}

const loginUser=async(req,res)=>
{
    try{
        const {email,password}=req.body
        const existemail=await User.findOne({email})


        if(!existemail)
        {
            return res.status(404).json({
                success:false,
                message:"user not found",
                data:email
            })
        }

        const validpassword=await bcrypt.compare(password,existemail.password)

        console.log("Entered email:", email)
        console.log("User found:", existemail)
        if(!validpassword)
        {
            return res.status(401).json({
                success:false,
                message:"invalid password",
                data:password
            })
        }
        const token=jwt.sign
        ({
            id:existemail._id,
            role:existemail.role
        },
            process.env.JWT_SECRET
        ,{
            expiresIn:"1d"
        }
        )

        console.log(token)

        console.log("Password matched:", validpassword)
        res.status(200).json({
            success:true,
            message:"login successful",
            token:token,
            user:{
                id:existemail._id,
                name:existemail.name,
                email:existemail.email,
                role:existemail.role
            },
            data:existemail
        })
    }
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:"login failed",
            data:error
        })
    }
}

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



module.exports= {registerUser,loginUser,getUsers}