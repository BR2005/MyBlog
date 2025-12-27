const express = require('express');
const multer  = require('multer')  ;

const Blog=require("../models/blog");
const{handlecreateblog,createblog,renderBlogpostpage,handleDeleteBlog}=require("../controllers/blogController");
const router = express.Router();
const {onlyGrantAccessTo,ensureAuthenticated}=require("../middlewares/auth");
const { on } = require('../models/comment');
router.get('/create',ensureAuthenticated, createblog)
const storage= multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"public/uploads/")
    },
    filename: (req, file, cb) => {
    cb(null, `${req.user.id}-${Date.now()}-${file.originalname}`);
}
})
const upload=multer({storage});
// Define user-related routes here
router.get('/view/:id', renderBlogpostpage);
router.get('/delete/:id',onlyGrantAccessTo("Admin"),handleDeleteBlog);
router.post('/create',ensureAuthenticated, upload.single("coverImage"),handlecreateblog);

module.exports = router;