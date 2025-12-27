const Comment=require("../models/comment");
exports.createComment=async function (req,res){
    if (!req.user) return res.json({error:"you are not login"})    
        const {blogId,content}=req.body;
        await Comment.create({blogId,content,createdby:req.user.id });
        return res.json({message:"comment created successfully"})
}