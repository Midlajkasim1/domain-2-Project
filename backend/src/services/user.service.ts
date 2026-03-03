
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { IAuthResponse, IUserService } from "./ServiceInterfaces/user.service.interface";
import { IUserMongoRepository, IUserSQLRepository } from "../repositories/Interfaces/user.repository.interface";


export class UserService implements IUserService {
  constructor(
    private sqlRepository: IUserSQLRepository,
    private mongoRepository: IUserMongoRepository
  ) {}

  async register(data: any): Promise<Omit<IAuthResponse, 'token'>> {    
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const role = data.role || "user";
    
    const sqlUser = await this.sqlRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role
    });

    const mongoUser = await this.mongoRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      sqlId: sqlUser.id,
      role
    });

    const payload = {
      id: mongoUser._id,
      email: mongoUser.email,
      role: mongoUser.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: "1d",
    });

    return {
      user: {
        id: mongoUser._id,
        name: mongoUser.name,
        email: mongoUser.email,
        role: mongoUser.role,
      }
   
    };
  }

  async login(email: string, password: string): Promise<Omit<IAuthResponse, 'token'>> {
    let user: any = await this.sqlRepository.findByEmail(email);
    let isMongoUser = false;

    if (!user) {
      user = await this.mongoRepository.findByEmail(email);
      isMongoUser = true;
      if (!user) throw new Error("User not found");
    }

    const hashedPassword = isMongoUser ? user.password : user.password;
    const isMatch = await bcrypt.compare(password, hashedPassword);
    
    if (!isMatch) throw new Error("Invalid password");

    const payload = {
      id: isMongoUser ? user._id : user.id,
      email: user.email,
      role: user.role,
    };


    return {
      user: {
        id: payload.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}