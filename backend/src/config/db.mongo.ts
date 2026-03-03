import mongoose, { mongo } from "mongoose";
import dotenv from "dotenv";
dotenv.config()



export class MongoConnection{
  private mongUrl:string;
  constructor(){
    this.mongUrl=process.env.MONGO_URL || "";
    if(!this.mongUrl){
      throw new Error("MongoDB URL is required");

    }
  }

  public async connect():Promise<void>{
    try {
      await mongoose.connect(this.mongUrl)
      console.log("Mongodb is connected")
    } catch (error) {
      console.error("MongoDB connection error",error)
    }
  }

  public async disconnect():Promise<void>{
    await mongoose.disconnect();
  }
}
export const mongoConnection = new MongoConnection();