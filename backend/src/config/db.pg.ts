import { Sequelize } from "sequelize";
import dotenv from 'dotenv'
dotenv.config()

export class PostgresConnection {
    public sequelize:Sequelize
    constructor(){
        this.sequelize=new Sequelize(
            process.env.PG_DB!,
                process.env.PG_USER!,
                 process.env.PG_PASSWORD!,
                 {
                    host:'localhost',
                    dialect:'postgres',
                    logging:false
                 }
                
        )
    }
    public async connect():Promise<void>{
        try{
            await this.sequelize.authenticate();
            console.log("PostgreSql connected");
        }catch(err){
            console.error("PostgreSql connection error",err)
            throw err
        }
    }
    public async disconnect():Promise<void>{
        await this.sequelize.close();
    }
}
export const postgresConnection= new PostgresConnection();
