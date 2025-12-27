const mongo=require("mongoose");
const userSchema= new mongo.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        required:true,
        default:"Normal",
    },
    profilePicture:{
        type:String,
    },
},{timestamps:true})

    const User= mongo.model("User",userSchema);
    module.exports=User;
