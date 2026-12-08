const express=require("express")
const router = express.Router();


const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

const{getUsers}=require("../controller/authController");
const { updateprofile } = require("../controller/userController");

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

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)

router.patch(
    'updateprofile',
    authmiddleware,
    authorizedrole("user"),
    updateprofile
)

module.exports=router;
