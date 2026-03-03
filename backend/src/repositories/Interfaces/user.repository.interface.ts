export interface IMongoUser {
    _id?: any;
    name: string;
    email: string;
    password: string;
    role: string;
    sqlId?: number;
  }

  export interface ISQLUser {
    id?: number;
    name: string;
    email: string;
    password: string;
    role: string;
  }

  export interface IUserSQLRepository {
    create(user: ISQLUser): Promise<any>;
    findByEmail(email: string): Promise<ISQLUser | null>;
    findById(id: number): Promise<ISQLUser | null>;
    update(id: number, user: Partial<ISQLUser>): Promise<number>;
    delete(id: number): Promise<number>;
  }
  
  export interface IUserMongoRepository {
    create(user: IMongoUser): Promise<any>;
    findByEmail(email: string): Promise<IMongoUser | null>;
    findById(id: number): Promise<IMongoUser | null>;
    update(id: number, user: Partial<IMongoUser>): Promise<any>;
    delete(id: number): Promise<any>;
  }