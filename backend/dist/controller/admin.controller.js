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
exports.deleteUser = exports.updateUser = exports.getUsers = void 0;
const user_repository_1 = require("../repositories/user.repository");
const user_repository_mongo_1 = require("../repositories/user.repository.mongo");
const admin_service_1 = require("../services/admin.service");
const sqlRepository = new user_repository_1.UserSQLRepository();
const mongoRepository = new user_repository_mongo_1.UserMongoRepository();
const adminService = new admin_service_1.AdminService(sqlRepository, mongoRepository);
const getUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield adminService.listUsers();
        res.json({ users });
    }
    catch (error) {
        res.status(500).json({ msg: "Error fetching users" });
    }
});
exports.getUsers = getUsers;
const updateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const { name, email } = req.body;
        if (!name || !email) {
            res.status(400).json({ msg: "Name and Email required" });
        }
        yield adminService.updateUser(id, { name, email });
        res.json({ msg: "user Updated.." });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: error.message || "failed to update" });
    }
});
exports.updateUser = updateUser;
const deleteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield adminService.deleteUser(id);
        res.json({ msg: "User deleted" });
    }
    catch (error) {
        res.status(500).json({ msg: error.message || "failed to update" });
    }
});
exports.deleteUser = deleteUser;
