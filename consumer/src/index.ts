import { Kafka } from "kafkajs";
import Redis from "ioredis";

const kafka = new Kafka({
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "stock-consumers" });

const redis = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379"),
});

async function consume() {
  await consumer.connect();
  await consumer.subscribe({ topic: "stock_prices", fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;
      const data = JSON.parse(message.value.toString());

      console.log("reading", data);

      await redis.hset(
        `stock:${data.ticker}`,
        "price",
        data.price.toString(),
        "timestamp",
        data.timestamp.toString()
      );
    },
  });
}
consume();
