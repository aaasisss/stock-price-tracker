import { useEffect, useState } from "react";

interface Stock {
  ticker: string;
  price: number;
  timestamp: number;
}

const TICKERS = ["AAPL", "GOOGL", "AMZN"];

export default function View() {
  const [stocks, setStocks] = useState<Record<string, Stock>>({});

  console.log("stocks", stocks);

  useEffect(() => {
    const interval = setInterval(() => {
      Promise.all(
        TICKERS.map((ticker) =>
          fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/stock/${ticker}`).then((res) =>
            res.json()
          )
        )
      ).then((data) => {
        const updated = Object.fromEntries(
          data.map((s: Stock) => [s.ticker, s])
        );
        setStocks((prev) => ({ ...prev, ...updated }));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Live Stock Prices</h1>
      <ul>
        {TICKERS.map((ticker) => (
          <li key={ticker} className="mb-2">
            {ticker}: ${stocks[ticker]?.price ?? "Loading..."}
          </li>
        ))}
      </ul>
    </div>
  );
}
