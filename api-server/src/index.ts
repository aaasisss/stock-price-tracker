import express from "express";
import Redis from "ioredis";
import cors from "cors";

const app = express();
app.use(cors());

const redis = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379"),
});

app.get("/api/stock/:ticker", async (req, res) => {
  const { ticker } = req.params;
  const data = await redis.hgetall(`stock:${ticker.toUpperCase()}`);

  if (!data || !data.price) return res.status(404).json({ error: "Not found" });

  res.json({
    ticker: ticker.toUpperCase(),
    price: parseFloat(data.price),
    timestamp: parseInt(data.timestamp || new Date().toISOString()),
  });
});

const port = parseInt(process.env.PORT || "3001");
app.listen(port, "0.0.0.0", () =>
  console.log(`API server running on port ${port}`)
);
