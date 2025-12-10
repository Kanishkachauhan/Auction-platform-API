import jwt from "jsonwebtoken";
import User from "../model/userModel.js";



 export const authMiddleware=async(req,res,next)=>{
    
    const token=req.cookies.token;
    
    if(!token){
        return res.json({
            success:false,
            message:"token is required"
    
        })
    }
   
    const tokenData=jwt.verify(token,process.env.SECRET);
    if(!tokenData){
        return res.status(401).json({
            success:false,
            message:"unautherized"
        })
    }
    const userId=tokenData.id;
    if(!userId){
        return res.json({
            success:false,
            message:"all things are required"

        })
    }
    const user=await User.findById(userId);
    if(!user){
        return res.json({
            success:false,
            message:"user not find"
        })
    }
    req.user=user;
   
    


    next();


}