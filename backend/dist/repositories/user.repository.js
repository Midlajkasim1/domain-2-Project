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
exports.UserSQLRepository = void 0;
const user_sql_1 = require("../models/user.sql");
class UserSQLRepository {
    create(user) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_sql_1.UserSQL.create(user);
        });
    }
    findByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield user_sql_1.UserSQL.findOne({ where: { email } });
            return user ? user.toJSON() : null;
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield user_sql_1.UserSQL.findByPk(id);
            return user ? user.toJSON() : null;
        });
    }
    update(id, user) {
        return __awaiter(this, void 0, void 0, function* () {
            const [affectedCount] = yield user_sql_1.UserSQL.update(user, { where: { id } });
            return affectedCount;
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_sql_1.UserSQL.destroy({ where: { id } });
        });
    }
}
exports.UserSQLRepository = UserSQLRepository;
