import { checkEnv } from "./config/checkEnv";

checkEnv();

import cors from "cors";
import express, { Application } from "express";
import "./config/firebase";
import { connectToMongo } from "./db/mongoose";
import routes from "./routes";

const app: Application = express();
const port = process.env.PORT ?? 3000;

// middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api", routes);

const startServer = async (): Promise<void> => {
  await connectToMongo();

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
