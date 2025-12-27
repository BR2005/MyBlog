const express = require('express');
const router = express.Router();
const{createComment}=require("../controllers/commentController");
const {ensureAuthenticated}=require("../middlewares/auth");
router.post('/create',ensureAuthenticated, createComment)
module.exports = router;