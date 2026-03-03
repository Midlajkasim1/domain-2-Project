import { Request, Response } from "express";
import jwt from "jsonwebtoken"; 
import { UserSQLRepository } from "../repositories/user.repository";
import { UserMongoRepository } from "../repositories/user.repository.mongo";
import { UserService } from "../services/user.service";


const sqlRepository = new UserSQLRepository();
const mongoRepository= new UserMongoRepository();
const userService = new UserService(sqlRepository,mongoRepository);

export const register = async (req: Request, res: Response) => {
  try {
    const result = await userService.register(req.body);
    
    const token = jwt.sign(
      {
        id: result.user.id,
        email: result.user.email,
        name:result.user.name,
        role: result.user.role,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 
    });
    
    res.status(201).json({
      user: result.user,
      msg: "Registration successful"
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Registration failed" });
  }
};
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await userService.login(email, password);
    
    const token = jwt.sign(
      {
        id: result.user.id,
        email: result.user.email,
        role: result.user.role,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 
    });
    
    res.status(200).json({
      user: result.user,
      msg: "Login successful"
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie('token');
  res.json({ msg: "Logout successful" });
};