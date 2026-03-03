import { UserSQL } from "../models/user.sql";
import { ISQLUser, IUserSQLRepository } from "./Interfaces/user.repository.interface";



export class UserSQLRepository implements IUserSQLRepository {
  async create(user: ISQLUser): Promise<any> {
    return await UserSQL.create(user as any);
  }

  async findByEmail(email: string): Promise<ISQLUser | null> {
    const user = await UserSQL.findOne({ where: { email } });
    return user ? user.toJSON() as ISQLUser : null;
  }

  async findById(id: number): Promise<ISQLUser | null> {
    const user = await UserSQL.findByPk(id);
    return user ? user.toJSON() as ISQLUser : null;
  }

  async update(id: number, user: Partial<ISQLUser>): Promise<number> {
    const [affectedCount] = await UserSQL.update(user, { where: { id } });
    return affectedCount;
  }

  async delete(id: number): Promise<number> {
    return await UserSQL.destroy({ where: { id } });
  }
}