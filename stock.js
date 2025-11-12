export default async function handler(req, res){
  const { symbol } = req.query
  if(!symbol) return res.status(400).json({ error: 'symbol required' })

  const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY
  if(!FINNHUB_API_KEY){
    return res.status(500).json({ error: 'FINNHUB_API_KEY not configured. Set it in Vercel or .env.local' })
  }

  // Using Finnhub's quote endpoint (free tier)
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(symbol)}&token=${FINNHUB_API_KEY}`
  try{
    const r = await fetch(url)
    if(!r.ok) {
      const text = await r.text()
      return res.status(502).send({ error: 'Upstream error', details: text })
    }
    const data = await r.json()
    // Finnhub returns: c=current price, h=high, l=low, o=open, pc=previous close
    return res.status(200).json({...data, symbol})
  }catch(err){
    return res.status(500).json({ error: err.message })
  }
}
