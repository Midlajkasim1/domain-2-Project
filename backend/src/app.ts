import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes";
import cookieParser from "cookie-parser"
import adminRoutes from "./routes/admin.routes"
import dotenv from "dotenv";
import { mongoConnection } from "./config/db.mongo";
import { postgresConnection } from "./config/db.pg";
dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
  })
);
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);


export const startApp = async () => {
  console.log("Connecting Mongo...");
  await mongoConnection.connect();
  console.log("Mongo connected. Now connecting Postgres...");
  await postgresConnection.connect();
  console.log("Both DBs connected");
  
  await postgresConnection.sequelize.sync({alter:true})

  console.log("Both databases are ready.");
};

export default app;
