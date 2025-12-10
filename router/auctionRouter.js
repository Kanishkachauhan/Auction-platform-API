
import express from "express";
import { createAuction, getAuction, getBid } from "../controller/auctionController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { createBid, getUserBid, updateBid } from "../controller/bidController.js";
 const auctionRouter=express.Router();
 auctionRouter.post("/auction",authMiddleware,createAuction);
 auctionRouter.patch("/auction/:id/bid",authMiddleware,updateBid);
 auctionRouter.get("/auction/:id/bidauction",authMiddleware,getBid);
 auctionRouter.get("/auction/:id/biduser",authMiddleware,getUserBid);
auctionRouter.post("/auction/:id/bid", authMiddleware, createBid);
auctionRouter.get("/auction",getAuction);

 

 export default auctionRouter;
