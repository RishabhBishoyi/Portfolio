import mongoose from "mongoose"

const fundSchema = new mongoose.Schema({

 fundName:String,

 amount:Number

})

const clientSchema = new mongoose.Schema({

 clientId:String,

 funds:[fundSchema],

 totalValue:Number,

 createdAt:{
  type:Date,
  default:Date.now
 }

})

export default mongoose.model("ClientPortfolio",clientSchema)