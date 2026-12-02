const express=require("express")
const router = express.Router();

const{loginUser,registerUser,getUsers}=require("../controller/userController")

router.post("/login",loginUser);
router.post("/register",registerUser);
router.get("/getusers",getUsers);

module.exports=router;