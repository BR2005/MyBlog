const Blog=require("../models/blog");

exports.renderHomepage=async function(req, res) {
    const blogs= await Blog.find({});
    return res.render("home",{user:req.user,blogs:blogs});
}
exports.renderLogin=function(req, res) {
    if(req.user) return res.redirect("/")
    return res.render("login");
}
exports.renderSignup=function(req, res) {
     if(req.user) return res.redirect("/")
    return res.render("signup");
}