import Auction from "../model/auctionModel.js";
import Bid from "../model/bidModel.js";

export const createAuction=async(req,res,next)=>{
    try{
        const data=req.body;
        const now=new Date();
        const auctionDate=new Date(data.date);
        if(now>=auctionDate){
            return res.json({
                success:false,
                message:"auction already finished"
            })
        }
        const user=req.user;
        const auction=await Auction.create({
            user:user._id,
            name:data.name,
            description:data.description,
            basePrice:data.basePrice,
            category:data.category,
            date:data.date,
            productImage:data.productImage,
            highestBid:data.basePrice,
            seller:data.seller

        })
        return res.json({
            success:true,
            data:auction,
            message:"auction creted"
        })

    }catch(error){
        next(error)
    }
}

export async function getBid(req, res, next) {
    try {
        const id = req.params.id;
        

        
        
        const auction = await Auction.findById(id);
        if (!auction) {
            return res.status(404).json({
                success: false,
                message: "Auction not found"
            });
        }
        
        
        const sortObj = {};
        if (req?.query?.sort === "offer") {
            sortObj.offer = req.query.order === "desc" ? -1 : 1;
        }
        
       
        const bidRecord = await Bid.find({
            auction: auction._id
        })
        .sort(sortObj)
        .populate("bidder", "-password");
        
        return res.status(200).json({
            success: true,
            data: bidRecord,
            message: "Bids fetched successfully"
        });
        
    } catch (error) {
        next(error);
    }
}

export const getAuction=async(req,res,next)=>{
    try{
        const {sort,q,category,order}=req.query;
        const sortObj={};
        const filterObj={};
        if(req?.query?.sort=="highestBid"){
            if(req?.query?.order=="desc")
                sortObj.highestBid=-1
            }else{
                sortObj.highestBid=1

            }
        

        if(category){
            filterObj.category=category

        }

        if(q){
            filterObj.name={
                $regix:"q",
                $options:"i"
            }
        }
        const auctions=await Auction.find().sort(sortObj).sort(filterObj);
        return res.json({
            success:true,
            data:auctions,
            message:"fatched seuccess"

        })
    }catch(error){
        next(error)
    }
}