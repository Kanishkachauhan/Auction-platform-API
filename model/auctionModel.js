import mongoose from "mongoose";
const auctionSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
    
    },
    description:{
        type:String,
        minlength:3,
        
    },
    basePrice:{
        type:Number,
        reuired:true,
        default:0
        
    },
    category:{
        type:String,
        required:true,
        enum:["luxery","cloths","furniture","others"]
    },
    date:{
        type:Date,
        required:true

    },
    productImage:{
        type:String

    },
    highestBid:{
        type:Number,
        required:true
    },
    highestBidder:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
       
    },
    seller:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true

    }

    
    
})
const Auction=mongoose.model("Auction",auctionSchema);
export default Auction;