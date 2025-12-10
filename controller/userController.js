import jwt from "jsonwebtoken";
import User from "../model/userModel.js";
import bcrypt from 'bcrypt'

export const signUp = async (req, res,next) => {
    try {
        const data = req.body;
        
        if (!data?.name?.trim() || !data?.username?.trim() || !data?.password?.trim()) {
            return res.status(400).json({
                success: false,
                message: "All fields required"
            });
        }

        const existingUser = await User.findOne({ username: data.username });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;

        const userCreate = await User.create(data);
        
        const token = jwt.sign({
            id: userCreate._id
        }, process.env.SECRET);

        return res.cookie("token", token).json({
            success: true,
            data: userCreate,
            message: "User created successfully"
        });

    } catch (error) {
       next(error)
    }
};
export const login=async(req,res,next)=>{
    try{
          const data=req.body;
          console.log(data)
        if(!data.username|| !data.password){
              return res.status(400).json({
                success: false,
                message: "All fields required"
            });
        }
        const user=await User.findOne({username:data.username})
        
        if (!user) {
            return res.json({
                success: false,
                message: "Invalid username "
            });
        }
        const correct=await bcrypt.compare(data.password,user.password);
        if(!correct){
            return res.status(400).json({
                success:false,
                message:"not matched"
            })
        }
        const token=jwt.sign({id:user._id},process.env.SECRET);
        return res.cookie("token",token).json({
            success:true,
            message:"login successfuly"
        })

    }catch(error){
        next(error);
    }
}