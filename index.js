const express =require("express");
const bodyParser=require("body-parser");        
const cookieParser=require("cookie-parser");

const BlogRoutes=require("./routers/blogRoutes");
const UserRoutes=require("./routers/userRoutes");
const StaticRoutes=require("./routers/staticRouter");
const CommentRoutes=require("./routers/commentRoutes");
const {checkForToken}=require("./middlewares/auth")
const path=require("path");
const app = express();
const mongoose=require("mongoose");
mongoose.connect("mongodb://localhost/RamsBlogDB").then(()=>console.log("MongoDB connected !")).catch((err)=>console.log("MongoDB connection error",err));
app.use(cookieParser());
app.use(checkForToken);
//middlewares
app.use(express.static(path.resolve("./public")));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));


//configuration
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));
//Register routes
app.use("/user",UserRoutes);
app.use("/blog",BlogRoutes);
app.use("/",StaticRoutes);
app.use("/comment",CommentRoutes);


//server listening
app.listen(8000,()=>{
    console.log("server started at port 8000");
})