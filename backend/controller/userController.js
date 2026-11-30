const User = require("../models/user")
const registerUser = async(req,res)=>
{
    try{
        const{name,email,password,age,role}=req.body
        const data = new User({
            name,
            email,
            password,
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
        res.status(200).json({
            success:true,
            message:"registered successfully and the data is stored successfully",
            data:data
        })

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"registration failed",
            data:error
        })
    }
}
module.exports= {registerUser}