const express = require('express');
const{handleUserlogin,handleUserSignup,handleUserLogout,renderUserBlogs}=require("../controllers/userController");
const {ensureAuthenticated}=require("../middlewares/auth");
const router = express.Router();
// Define user-related routes here
router.post('/login', handleUserlogin);
router.post('/signup', handleUserSignup);
router.get('/logout', handleUserLogout);
router.get('/blogs', ensureAuthenticated, renderUserBlogs);

module.exports = router;