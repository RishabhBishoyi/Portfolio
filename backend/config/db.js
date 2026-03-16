import mongoose from "mongoose"

export const connectDB = async ()=>{

 await mongoose.connect("mongodb://localhost:27017/portfolio")

 console.log("MongoDB Connected")

}