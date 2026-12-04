const User = require("../models/user")
const dotenv = require("dotenv")
dotenv.config()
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


module.exports={getUsers}