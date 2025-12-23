import { Job, Worker } from "bullmq";
import { Redis } from "ioredis";
import { ApiCotationCall } from "./src/api-cotation";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const connection = new Redis({
  host: "localhost",
  port: "6379",
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "viewCotation",
  async (job: Job) => {
    await job.updateProgress(10);
    console.log("jobdata", job.data);
    const response = await ApiCotationCall(job.data.coins);
    await sleep(6000);
    return response;
  },
  {
    connection,
    // removeOnComplete: { count: 1000 },
    // removeOnFail: { count: 5000 },
    removeOnComplete: {
      age: 3600 * 2, // keep up to 2 hours
      count: 1000, // keep up to 1000 jobs
    },
    removeOnFail: {
      age: 24 * 3600, // keep up to 24 hours
    },
    concurrency: 1,
  }
);

worker.on("completed", (job: Job, returnvalue: any) => {
  // Do something with the return value.
  //   console.log("success");
  //   console.log(job);
  //   console.log(
  //     "-----------------------------------------------------------------------------------------------------"
  //   );
  console.log("completed", returnvalue);
});

worker.on("active", (job: Job, returnvalue: any) => {
  // Do something with the return value.
  //   console.log("success");
  //   console.log(job);
  //   console.log(
  //     "-----------------------------------------------------------------------------------------------------"
  //   );
  console.log("active", job.data);
});
