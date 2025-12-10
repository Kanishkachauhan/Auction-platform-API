

import { login, signUp } from "../controller/userController.js";

import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
 const userRouter=express.Router();
 userRouter.post("/users",signUp);
 userRouter.post("/users/login",login)

 export default userRouter;
