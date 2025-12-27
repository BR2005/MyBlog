const Blog = require('../models/blog');
const Comment = require('../models/comment');

exports.createblog = (req, res) =>  {
    res.render("createblog",{user:req.user})
}
exports.handlecreateblog = async function (req, res) {
  try {
    const { title, content } = req.body;

    if (!title) throw new Error("Title is required");
    if (!content) throw new Error("Content is required");

    // ✅ Save blog and store it
    const blog = await Blog.create({
      title,
      content,
      createdby: req.user.id,
      image: req.file.filename
    });

    // ✅ Now blog.id exists
    await Comment.create({
      blogId: blog._id,
      content: "Welcome to the blog comment section!",
      createdby: req.user.id
    });

    return res.render("createblog", {
      message: "Blog created successfully"
    });

  } catch (error) {
    return res.render("createblog", {
      error: error.message
    });
  }
};
exports.renderBlogpostpage= async function(req, res) {
        try {
            const id = req.params.id;
            const blog = await Blog.findByIdAndUpdate(id, { $inc: {views: 1}}).populate('createdby');
            const comments = await Comment.find({blogId:blog.id}).populate('createdby');
            console.log(blog);
            return res.render('blog',{
                user:req.user,
                blog,
                comments,
            })
        } catch (error) {
            res.render("home")
        }
    }
exports.handleDeleteBlog= async function(req,res) {
    await Blog.deleteOne({_id:req.params.id});
    return res.redirect("/");
    }