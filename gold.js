export default async function handler(req, res){
  // Prefer Metals-API (metals-api.com). If not set, try GoldAPI as fallback.
  const METALS_API_KEY = process.env.METALS_API_KEY
  const GOLDAPI_KEY = process.env.GOLDAPI_KEY

  try{
    if(METALS_API_KEY){
      // Example: https://metals-api.com/api/latest?access_key=YOUR_KEY&symbols=XAU&base=USD
      const url = `https://metals-api.com/api/latest?access_key=${METALS_API_KEY}&symbols=XAU&base=USD`
      const r = await fetch(url)
      if(!r.ok) {
        const txt = await r.text()
        return res.status(502).json({ error: 'Metals-API upstream error', details: txt })
      }
      const data = await r.json()
      // Metals-API returns rates object: rates.XAU = price of XAU in base currency per unit
      // We'll return a simplified object
      const price = data && data.rates && data.rates.XAU ? data.rates.XAU : null
      return res.status(200).json({ provider: 'metals-api', raw: data, price })
    }else if(GOLDAPI_KEY){
      const url = `https://www.goldapi.io/api/XAU/USD`
      const r = await fetch(url, { headers: { 'x-access-token': GOLDAPI_KEY, 'Content-Type':'application/json' }})
      if(!r.ok){
        const txt = await r.text()
        return res.status(502).json({ error: 'GoldAPI upstream error', details: txt })
      }
      const data = await r.json()
      // goldapi returns fields like 'price'
      return res.status(200).json({ provider: 'goldapi', raw: data, price: data.price })
    }else{
      return res.status(500).json({ error: 'No METALS_API_KEY or GOLDAPI_KEY configured. Set one in Vercel or .env.local' })
    }
  }catch(err){
    return res.status(500).json({ error: err.message })
  }
}
