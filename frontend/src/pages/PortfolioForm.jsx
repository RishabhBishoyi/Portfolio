import { useState } from "react"
import api from "../api/api"
import "../styles/Portfolio.css"

function PortfolioForm(){

 const [funds,setFunds] = useState([
  {fundName:"Mirae Asset Large Cap", amount:0},
  {fundName:"Parag Parikh Flexi Cap", amount:0},
  {fundName:"HDFC Mid Cap", amount:0},
  {fundName:"ICICI Bond Fund", amount:0},
  {fundName:"Nippon Gold ETF", amount:0}
 ])

 const [result,setResult] = useState([])

 const handleChange=(i,value)=>{

  const copy=[...funds]

  copy[i].amount = Number(value)

  setFunds(copy)

 }

 const submit = async()=>{

  const res = await api.post("/portfolio",{

   clientId:"client1",
   funds

  })

  setResult(res.data.recommendation)

 }

 return(

  <div className="container">

   <h2 className="title">Portfolio Rebalancer</h2>

   {funds.map((f,i)=>(
    <div key={i} className="fund-row">

     <label>{f.fundName}</label>

     <input
      type="number"
      placeholder="Enter amount"
      onChange={(e)=>handleChange(i,e.target.value)}
     />

    </div>
   ))}

   <button className="submit-btn" onClick={submit}>
    Calculate Recommendation
   </button>

   {result.length>0 && (

    <div className="result-section">

     <h3>Recommendation</h3>

     <table className="result-table">

      <thead>
       <tr>
        <th>Fund</th>
        <th>Current %</th>
        <th>Target %</th>
        <th>Action</th>
        <th>Amount</th>
       </tr>
      </thead>

      <tbody>

       {result.map((r,i)=>{

        let actionClass="hold"

        if(r.action==="BUY") actionClass="buy"

        if(r.action==="SELL") actionClass="sell"

        return(
         <tr key={i}>

          <td>{r.fundName}</td>

          <td>{r.currentPercent}%</td>

          <td>{r.targetPercent}%</td>

          <td className={actionClass}>{r.action}</td>

          <td>₹{r.amount}</td>

         </tr>
        )

       })}

      </tbody>

     </table>

    </div>

   )}

  </div>

 )

}

export default PortfolioForm