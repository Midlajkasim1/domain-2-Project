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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.login = exports.register = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_repository_1 = require("../repositories/user.repository");
const user_repository_mongo_1 = require("../repositories/user.repository.mongo");
const user_service_1 = require("../services/user.service");
const sqlRepository = new user_repository_1.UserSQLRepository();
const mongoRepository = new user_repository_mongo_1.UserMongoRepository();
const userService = new user_service_1.UserService(sqlRepository, mongoRepository);
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield userService.register(req.body);
        const token = jsonwebtoken_1.default.sign({
            id: result.user.id,
            email: result.user.email,
            name: result.user.name,
            role: result.user.role,
        }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000
        });
        res.status(201).json({
            user: result.user,
            msg: "Registration successful"
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message || "Registration failed" });
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        const result = yield userService.login(email, password);
        const token = jsonwebtoken_1.default.sign({
            id: result.user.id,
            email: result.user.email,
            role: result.user.role,
        }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000
        });
        res.status(200).json({
            user: result.user,
            msg: "Login successful"
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
exports.login = login;
const logout = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.clearCookie('token');
    res.json({ msg: "Logout successful" });
});
exports.logout = logout;
