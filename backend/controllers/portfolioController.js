import ClientPortfolio from "../models/ClientPortfolio.js"
import RecommendedPortfolio from "../models/RecommendedPortfolio.js"
import { calculateRebalance } from "../services/rebalanceService.js"

export const submitPortfolio = async(req,res)=>{

 const {clientId,funds} = req.body

 const totalValue = funds.reduce(
  (sum,f)=> sum + Number(f.amount),0
 )

 let portfolio = await ClientPortfolio.findOne({clientId})

 if(portfolio){

  portfolio.funds = funds
  portfolio.totalValue = totalValue

 }else{

  portfolio = new ClientPortfolio({
   clientId,
   funds,
   totalValue
  })

 }

 await portfolio.save()

 const recommended = await RecommendedPortfolio.find()

 const recommendation = calculateRebalance(
  recommended,
  funds
 )

 res.json({
  portfolio,
  recommendation
 })

}