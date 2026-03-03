
import { Op } from "sequelize";
import { UserSQL } from "../models/user.sql";
import { IUserMongoRepository, IUserSQLRepository } from "../repositories/Interfaces/user.repository.interface";
import { IAdminService } from "./ServiceInterfaces/admin.service.interface";


export class AdminService implements IAdminService {
  constructor(
    private sqlRepository: IUserSQLRepository,
    private mongoRepository: IUserMongoRepository
  ) {}

  async listUsers(): Promise<any[]> {
    const users = await UserSQL.findAll({
      attributes: ["id", "name", "email"],
      where: { role: { [Op.ne]: "admin" } },
    });
    return users;
  }

  async updateUser(id: number, data: { name: string; email: string }): Promise<void> {
    const sqlUpdateCount = await this.sqlRepository.update(id, data);
    if (sqlUpdateCount === 0) throw new Error("Failed to update user in SQL");

    try {
      await this.mongoRepository.update(id, data);
    } catch (error) {
      const sqlUser = await this.sqlRepository.findById(id);
      if (sqlUser) {
        await this.sqlRepository.update(id, {
          name: sqlUser.name,
          email: sqlUser.email
        });
      }
      throw new Error("Failed to update user in MongoDB, rollback SQL done");
    }
  }

  async deleteUser(id: number): Promise<void> {
    const sqlUser = await this.sqlRepository.findById(id);
    const mongoUser = await this.mongoRepository.findById(id);
    
    if (!sqlUser) throw new Error("User not found in SQL");
    if (!mongoUser) throw new Error("User not found in MongoDB");

    const mongoDeleted = await this.mongoRepository.delete(id);
    if (!mongoDeleted) throw new Error("Failed to delete user in MongoDB");

    try {
      await this.sqlRepository.delete(id);
    } catch (error) {
      await this.mongoRepository.create(mongoUser);
      throw new Error("Failed to delete user in SQL, rollback MongoDB done");
    }
  }
}