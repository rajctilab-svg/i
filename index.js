import {useState} from 'react'

export default function Home(){
  const [symbol, setSymbol] = useState('AAPL')
  const [stock, setStock] = useState(null)
  const [gold, setGold] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  async function fetchData(e){
    e.preventDefault()
    setLoading(true); setErr(null)
    try{
      const [sRes, gRes] = await Promise.all([
        fetch(`/api/stock?symbol=${encodeURIComponent(symbol)}`),
        fetch(`/api/gold`)
      ])
      if(!sRes.ok) throw new Error('Stock API error')
      if(!gRes.ok) throw new Error('Gold API error')
      const s = await sRes.json()
      const g = await gRes.json()
      setStock(s)
      setGold(g)
    }catch(e){
      setErr(e.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Currency → Crypto / Stock / Gold (demo)</h1>
      <form onSubmit={fetchData} style={{marginBottom:20}}>
        <label>Stock symbol: &nbsp;
          <input value={symbol} onChange={e=>setSymbol(e.target.value)} />
        </label>
        &nbsp;
        <button type="submit">Get rates</button>
      </form>

      {loading && <p>Loading…</p>}
      {err && <p style={{color:'red'}}>Error: {err}</p>}

      {stock && (
        <section>
          <h2>Stock</h2>
          <pre>{JSON.stringify(stock,null,2)}</pre>
          <p>Price: {stock.current ?? stock.c ?? 'N/A'}</p>
        </section>
      )}

      {gold && (
        <section>
          <h2>Gold (spot)</h2>
          <pre>{JSON.stringify(gold,null,2)}</pre>
          <p>Price: {gold.price ?? gold.result ?? 'N/A'}</p>
        </section>
      )}
    </main>
  )
}
