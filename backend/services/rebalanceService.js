export const calculateRebalance = (recommended, clientFunds)=>{

 let total = clientFunds.reduce(
  (sum,f)=> sum + Number(f.amount),0
 )

 const result = []

 recommended.forEach(rec=>{

  const fund = clientFunds.find(
   f=> f.fundName === rec.fundName
  )

  const currentValue = fund ? fund.amount : 0

  const currentPercent = (currentValue / total) * 100

  const drift = rec.recommendedPercent - currentPercent

  const amount = (drift * total) / 100

  let action = "HOLD"

  if(drift > 0) action="BUY"

  if(drift < 0) action="SELL"

  result.push({

   fundName:rec.fundName,

   currentPercent:currentPercent.toFixed(2),

   targetPercent:rec.recommendedPercent,

   action,

   amount:Math.abs(Math.round(amount))

  })

 })

 return result

}