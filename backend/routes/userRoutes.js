const express=require("express")
const router = express.Router();

const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

const{loginUser,registerUser,getUsers}=require("../controller/userController")

router.post("/login",loginUser);
router.post("/register",registerUser);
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