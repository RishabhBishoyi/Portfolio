import mongoose from "mongoose"

const schema = new mongoose.Schema({

 fundName:String,

 recommendedPercent:Number

})

export default mongoose.model("RecommendedPortfolio",schema)