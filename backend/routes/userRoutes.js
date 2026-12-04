const express=require("express")
const router = express.Router();


const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

const{getUsers}=require("../controller/authController")

router.get("/getusers",authmiddleware,(req,res)=>{
    res.status(200).json({
        succes:true,
        message:"profile accessed succesfully",
        user:req.user 
    })
})

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

module.exports=router;
