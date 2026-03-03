import { UserMongo } from "../models/user.mongo";
import { IMongoUser, IUserMongoRepository } from "./Interfaces/user.repository.interface";



export class UserMongoRepository implements IUserMongoRepository {
  async create(user: IMongoUser): Promise<any> {
    return await new UserMongo(user).save();
  }

  async findByEmail(email: string): Promise<IMongoUser | null> {
    return await UserMongo.findOne({ email });
  }

  async findById(id: number): Promise<IMongoUser | null> {
    return await UserMongo.findOne({ sqlId: id });
  }

  async update(id: number, user: Partial<IMongoUser>): Promise<any> {
    const mongoUser = await UserMongo.findOne({ sqlId: id });
    if (!mongoUser) throw new Error("User not found in MongoDB");
    
   
    if (user.email) {
      const existingUser = await UserMongo.findOne({ 
        email: user.email, 
        _id: { $ne: mongoUser._id } 
      });
      if (existingUser) throw new Error("Email already exists");
    }
    
    return await UserMongo.findByIdAndUpdate(mongoUser._id, user, { new: true });
  }

  async delete(id: number): Promise<any> {
    const mongoUser = await UserMongo.findOne({ sqlId: id });
    if (!mongoUser) throw new Error("User not found in MongoDB");
    
    return await UserMongo.findByIdAndDelete(mongoUser._id);
  }
}
