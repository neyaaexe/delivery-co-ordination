const jwt = require("jsonwebtoken")
const User = require("../models/user")

const authMiddleware = async (req,res,next)=>
{
    try{
        const authheader=req.headers.authorization;

        if(!authheader || !authheader.startsWith("Bearer "))
        {
            return res.status(400).json({
                success:false,
                message:"the authorization is not true or it doesn't start with bearer"
            })
        }

        const token = authheader.split(" ")[1]

        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        const user =await User.findById(decoded.id).select("_id role")
        
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"user not found"
            })
        }

        req.user={
            id:user._id,
            role:user.role
        }

        next();
    }
    catch(error)
    {
        if(error.name==="JsonWebTokenError" || error.name ==="TokenExpiredError")
        {
            return res.status(401).json({
                success:false,
                message:"token is expired or the token is invalid"
            })
        }

        return res.status(500).json({
            success:false,
            message:"authentication failed"
        })
    }
}
module.exports=authMiddleware