const express = require("express");
const axios = require("axios");
const router = express.Router();

const BASE = "https://query1.finance.yahoo.com/v8/finance/chart/";
const SEARCH = "https://query1.finance.yahoo.com/v1/finance/search";

async function yahooQuote(symbol) {
  const r = await axios.get(`${BASE}${encodeURIComponent(symbol)}`, {
    params: { range: "1d", interval: "1d" },
    headers: { "User-Agent": "Mozilla/5.0" }
  });
  const result = r.data?.chart?.result?.[0];
  if (!result) return null;
  const m = result.meta || {};
  return {
    symbol: m.symbol || symbol,
    name: m.longName || m.shortName || symbol,
    exchange: m.exchangeName || m.fullExchangeName || "N/A",
    currency: m.currency || "N/A",
    price: m.regularMarketPrice ?? null,
    previousClose: m.previousClose ?? m.chartPreviousClose ?? null,
    open: m.regularMarketOpen ?? null,
    dayHigh: m.regularMarketDayHigh ?? null,
    dayLow: m.regularMarketDayLow ?? null,
    volume: m.regularMarketVolume ?? null,
    marketCap: m.marketCap ?? null,
    changesPercentage: (m.regularMarketPrice != null && (m.previousClose ?? m.chartPreviousClose))
      ? Number((((m.regularMarketPrice - (m.previousClose ?? m.chartPreviousClose)) / (m.previousClose ?? m.chartPreviousClose)) * 100).toFixed(2))
      : null,
    change: (m.regularMarketPrice != null && (m.previousClose ?? m.chartPreviousClose))
      ? Number((m.regularMarketPrice - (m.previousClose ?? m.chartPreviousClose)).toFixed(2))
      : null,
    sector: "N/A", industry: "N/A", country: "N/A", ceo: "N/A", website: "", description: "Company details loaded dynamically for the selected stock."
  };
}

router.get("/search", async (req,res)=>{
  try{
    const q = (req.query.query || "").trim();
    if(!q) return res.status(400).json({message:"Search query is required"});
    const s = await axios.get(SEARCH,{params:{q,quotesCount:20,newsCount:0},headers:{"User-Agent":"Mozilla/5.0"}});
    const quotes = (s.data?.quotes || []).filter(x=>x.symbol && ["EQUITY","MUTUALFUND"].includes(x.quoteType || "EQUITY")).slice(0,12);
    const cards = await Promise.all(quotes.map(async (q)=>{
      try{
        const d = await yahooQuote(q.symbol);
        return d || {symbol:q.symbol,name:q.longname||q.shortname||q.symbol,exchange:q.exchange||"N/A",currency:q.currency||"N/A",price:null,changesPercentage:null,marketCap:null,volume:null,open:null,dayHigh:null,dayLow:null,previousClose:null,sector:"N/A",industry:"N/A"};
      }catch{
        return {symbol:q.symbol,name:q.longname||q.shortname||q.symbol,exchange:q.exchange||"N/A",currency:q.currency||"N/A",price:null,changesPercentage:null,marketCap:null,volume:null,open:null,dayHigh:null,dayLow:null,previousClose:null,sector:"N/A",industry:"N/A"};
      }
    }));
    res.json(cards);
  }catch(err){
    console.log(err.message);
    res.status(500).json({message:"Unable to search company"});
  }
});

router.get("/details/:symbol", async (req,res)=>{
  try{
    const symbol = decodeURIComponent(req.params.symbol);
    const d = await yahooQuote(symbol);
    if(!d) return res.status(404).json({message:"Company details not found"});
    res.json(d);
  }catch(err){
    console.log(err.message);
    res.status(500).json({message:"Unable to fetch company details"});
  }
});
module.exports = router;
