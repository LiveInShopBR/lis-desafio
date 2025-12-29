import "reflect-metadata";
import express from "express";
import cors from "cors";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

import userRoutes from "./routes/user";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:4200",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "x-user-id"],
}));

app.use(express.json());

export const AppDataSource = new DataSource({
  type: process.env.DB_TYPE! as any,
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  username: process.env.DB_USERNAME!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,
  synchronize: true,
  logging: true,
  entities: [__dirname + "/entities/*.ts"],
});

AppDataSource.initialize()
  .then(() => {
    console.log("DB Connected!");

    app.use("/users", userRoutes);

    app.listen(3000, () =>
      console.log("Server running, port 3000")
    );
  })
  .catch((err) => {
    console.error("Error on DB connection", err);
  });
