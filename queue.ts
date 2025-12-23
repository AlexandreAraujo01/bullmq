import { Queue } from "bullmq";
import { Redis } from "ioredis";

const connection = new Redis({
  host: "localhost",
  port: "6379",
  maxRetriesPerRequest: null,
});

// Reuse the ioredis instance in 2 different producers
const cotationQueue = new Queue("viewCotation", { connection });

cotationQueue.add("BRL-COTATION", { coins: ["USD-BRL", "EUR-BRL", "BTC-BRL"] });

cotationQueue.add("BRL-COTATION", { coins: ["BTC-USD"] });
