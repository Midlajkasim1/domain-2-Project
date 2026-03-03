"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSQL = void 0;
const sequelize_1 = require("sequelize");
const db_pg_1 = require("../config/db.pg");
const { sequelize } = db_pg_1.postgresConnection;
exports.UserSQL = sequelize.define('User', {
    id: {
        type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false
    },
    name: sequelize_1.DataTypes.STRING,
    email: { type: sequelize_1.DataTypes.STRING, unique: true },
    password: sequelize_1.DataTypes.STRING,
    role: { type: sequelize_1.DataTypes.STRING, defaultValue: 'user' }
}, {
    tableName: 'users',
    timestamps: false
});
