import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import userRouter from "./router/userRouter.js";
import auctionRouter from "./router/auctionRouter.js";



dotenv.config();
const databaseURL=process.env.DB_URL;

const server=express();


server.use(express.json());
server.use(cookieParser());
server.use(userRouter);
server.use(auctionRouter)
server.use(errorMiddleware)



mongoose.connect(databaseURL).then(()=>{
    server.listen(3000,()=>{
        console.log("Server is running on port 3000");
    })
})

