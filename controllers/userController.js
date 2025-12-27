//functions will be here

const User=require("../models/user");
const Blog=require("../models/blog");
const {generateTokenForUser}=require("../utilitis/auth");
exports.handleUserlogin = async function(req, res) {
      const {email, password} = req.body;
      try{
        if(!email||!password) throw new Error("Email and password are required");
        const user = await User.findOne({email});
        if(!user) throw new Error("User not found, please signup");
        if(user.password!==password) throw new Error("Invalid password, please try again");
       //token
       const token = await generateTokenForUser(user._id)
      
       return res.cookie("token", token).redirect("/")
    }
      
      catch(error){
        return res.render("login",{
            error,
        })
      }
}

exports.handleUserSignup = async function(req, res) {
   const {fullname, email, password} = req.body;
   try{
    if(!fullname) throw new Error("Fullname is required");
    if(!email) throw new Error("Email is required");
    if(!password||password.length<6) throw new Error("Password is required");

    const user= await User.create({fullname,email,password});
    const token = await generateTokenForUser(user._id)
     return res.cookie("token", token).redirect("/")
    ;
   }
   catch(error){
    res.render('signup',{
        error,
    })
   }
}
 exports.handleUserLogout = function(req, res) {
    res.clearCookie("token");
    return res.redirect("/");
 }
 exports.renderUserBlogs= async function(req,res){
    if(!req.user) return res.redirect("/login");
    const blogs= await Blog.find({createdby:req.user.id});
    return res.render("userBlogs",{
      user:req.user,
      blogs,
    })
 }