import mongoose from "mongoose"
import RecommendedPortfolio from "../models/RecommendedPortfolio.js"

mongoose.connect("mongodb://localhost:27017/portfolio")

const data = [

 {fundName:"Mirae Asset Large Cap", recommendedPercent:30},
 {fundName:"Parag Parikh Flexi Cap", recommendedPercent:25},
 {fundName:"HDFC Mid Cap", recommendedPercent:20},
 {fundName:"ICICI Bond Fund", recommendedPercent:15},
 {fundName:"Nippon Gold ETF", recommendedPercent:10}

]

const seed = async()=>{

 await RecommendedPortfolio.deleteMany()

 await RecommendedPortfolio.insertMany(data)

 console.log("Recommended portfolio inserted")

 process.exit()

}

seed()