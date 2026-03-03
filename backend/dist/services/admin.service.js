"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const sequelize_1 = require("sequelize");
const user_sql_1 = require("../models/user.sql");
class AdminService {
    constructor(sqlRepository, mongoRepository) {
        this.sqlRepository = sqlRepository;
        this.mongoRepository = mongoRepository;
    }
    listUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            const users = yield user_sql_1.UserSQL.findAll({
                attributes: ["id", "name", "email"],
                where: { role: { [sequelize_1.Op.ne]: "admin" } },
            });
            return users;
        });
    }
    updateUser(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const sqlUpdateCount = yield this.sqlRepository.update(id, data);
            if (sqlUpdateCount === 0)
                throw new Error("Failed to update user in SQL");
            try {
                yield this.mongoRepository.update(id, data);
            }
            catch (error) {
                const sqlUser = yield this.sqlRepository.findById(id);
                if (sqlUser) {
                    yield this.sqlRepository.update(id, {
                        name: sqlUser.name,
                        email: sqlUser.email
                    });
                }
                throw new Error("Failed to update user in MongoDB, rollback SQL done");
            }
        });
    }
    deleteUser(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const sqlUser = yield this.sqlRepository.findById(id);
            const mongoUser = yield this.mongoRepository.findById(id);
            if (!sqlUser)
                throw new Error("User not found in SQL");
            if (!mongoUser)
                throw new Error("User not found in MongoDB");
            const mongoDeleted = yield this.mongoRepository.delete(id);
            if (!mongoDeleted)
                throw new Error("Failed to delete user in MongoDB");
            try {
                yield this.sqlRepository.delete(id);
            }
            catch (error) {
                yield this.mongoRepository.create(mongoUser);
                throw new Error("Failed to delete user in SQL, rollback MongoDB done");
            }
        });
    }
}
exports.AdminService = AdminService;
