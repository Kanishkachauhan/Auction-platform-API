import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
    
    },
    username:{
        type:String,
        required:true,
        minlength:3,
        unique:true
    },
    password:{
        type:String,
        reuired:true,
        minlenth:5
    },
    
    
})
const User=mongoose.model("User",userSchema);
export default User;