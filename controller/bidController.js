import Auction from "../model/auctionModel.js";
import Bid from "../model/bidModel.js";

export const updateBid=async(req,res,next)=>{
    try{
        
        const id=req.params.id;
        const auction=await Auction.findById(id);
        if(!auction){

            return res.json({
                success:false,
                message:"auction not available"
            })
        }
        if(auction.highestBid<req.body.offer){
            await auction.updateOne({
                highestBid:req.body.offer,
                highestBidder:req.user._id

            })
            return res.json({
                success:true,
                data:auction,
                message:"updates successfuly Bid"
            })
        }
    }catch(error){
        next(error)
    }
}

export const getUserBid=async(req,res,next)=>{
    try{
        const id=req.params.id;
        
        const user=req.user;
        const sortObj={};
        if(req?.query?.sort=="offer"){
            if(req.query.order="desc"){
                sortObj.offer=-1;
            }else{
                sortObj.offer=1
            }
        }
         const  userbidRecord=await Bid.find({
            bidder:user._id
        }).sort(sortObj)
        .populate({
            path:"auction",
            populate:{
                path:"highestBidder"
            }
        });
        return res.json({
            success:true,
            data:userbidRecord,
            message:"bid fatched"

        })
        
        }
    catch(error){
        next(error)
    }


}
export const createBid=async(req,res,next)=>{
    try{
       const id=req.params.id;
       const {offer}=req.body;
       const user=req.user
       const auction=await Auction.findById(id);
              
       if(!auction){
        return res.json({
            success:false,
            message:"auction not present "
        })
       }
       const bid= await Bid.create({
        bidder:user._id,
        auction:auction._id,
        offer:offer
       
       } )
 return res.json({
    success:true,
    data:bid,
    message:"bid created"
 })



    }catch(error){
        next(error)
    }
}