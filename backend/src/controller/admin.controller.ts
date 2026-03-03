import { Request, Response } from "express";
import { UserSQLRepository } from "../repositories/user.repository";
import { UserMongoRepository } from "../repositories/user.repository.mongo";
import { AdminService } from "../services/admin.service";


const sqlRepository = new UserSQLRepository();
const mongoRepository= new UserMongoRepository();
const adminService = new AdminService(sqlRepository,mongoRepository);

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await adminService.listUsers();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ msg: "Error fetching users" });
  }
};

export const updateUser = async (req:Request,res:Response):Promise<void>=>{
  try{
    const id = Number(req.params.id)
    const {name,email}= req.body;
    if(!name||!email){
      res.status(400).json({msg:"Name and Email required"})
    }
    await adminService.updateUser(id,{name,email})
    res.json({msg:"user Updated.."})
  }catch(error:any){
    console.error(error)
    res.status(500).json({msg:error.message || "failed to update"})
  }
}

export const deleteUser = async (req:Request,res:Response):Promise<void>=>{
  try {
    const id= Number(req.params.id)
    await adminService.deleteUser(id)
    res.json({msg:"User deleted"})
  } catch (error:any) {
    res.status(500).json({msg:error.message || "failed to update"})
  }
}