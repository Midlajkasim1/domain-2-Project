import { DataTypes } from "sequelize";
import { postgresConnection } from "../config/db.pg";


const {sequelize} = postgresConnection
export const UserSQL = sequelize.define('User',{
    id:{
        type:DataTypes.INTEGER, autoIncrement:true,primaryKey:true,allowNull:false
    },
    name:DataTypes.STRING,
    email:{type:DataTypes.STRING,unique:true},
    password:DataTypes.STRING,
    role:{type:DataTypes.STRING,defaultValue:'user'}
},{
    tableName:'users',
    timestamps:false
}
)