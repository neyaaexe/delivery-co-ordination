const express=require("express")
const router = express.Router();


const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

const upload = require("../middleware/uploadmiddleware");
const {getUsers, getuserbyId, updateprofile ,uploadProfilePhoto,getProfilePhoto} = require("../controller/userController");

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
    '/updateprofile',
    authmiddleware,
    authorizedrole("user"),
    updateprofile
)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);


module.exports=router;
