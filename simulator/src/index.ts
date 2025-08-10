import { Kafka } from "kafkajs";

const kafka = new Kafka({
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
});
const producer = kafka.producer();

const stocks: Record<string, number> = {
  AAPL: 150,
  GOOGL: 2800,
  AMZN: 3300,
};

async function simulate() {
  await producer.connect();
  while (true) {
    for (const [ticker, price] of Object.entries(stocks)) {
      const newPrice = +(price * (1 + (Math.random() - 0.5) / 100)).toFixed(2);
      stocks[ticker] = newPrice;
      console.log("sendig", {
        topic: "stock_prices",
        messages: [
          {
            key: ticker,
            value: JSON.stringify({
              ticker,
              price: newPrice,
              timestamp: Date.now(),
            }),
          },
        ],
      });

      await producer.send({
        topic: "stock_prices",
        messages: [
          {
            key: ticker,
            value: JSON.stringify({
              ticker,
              price: newPrice,
              timestamp: Date.now(),
            }),
          },
        ],
      });
    }
    await new Promise((res) => setTimeout(res, 1000));
  }
}
simulate();
