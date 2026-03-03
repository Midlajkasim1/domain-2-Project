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
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class UserService {
    constructor(sqlRepository, mongoRepository) {
        this.sqlRepository = sqlRepository;
        this.mongoRepository = mongoRepository;
    }
    register(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const hashedPassword = yield bcrypt_1.default.hash(data.password, 10);
            const role = data.role || "user";
            const sqlUser = yield this.sqlRepository.create({
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role
            });
            const mongoUser = yield this.mongoRepository.create({
                name: data.name,
                email: data.email,
                password: hashedPassword,
                sqlId: sqlUser.id,
                role
            });
            const payload = {
                id: mongoUser._id,
                email: mongoUser.email,
                role: mongoUser.role,
            };
            const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "1d",
            });
            return {
                user: {
                    id: mongoUser._id,
                    name: mongoUser.name,
                    email: mongoUser.email,
                    role: mongoUser.role,
                }
            };
        });
    }
    login(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            let user = yield this.sqlRepository.findByEmail(email);
            let isMongoUser = false;
            if (!user) {
                user = yield this.mongoRepository.findByEmail(email);
                isMongoUser = true;
                if (!user)
                    throw new Error("User not found");
            }
            const hashedPassword = isMongoUser ? user.password : user.password;
            const isMatch = yield bcrypt_1.default.compare(password, hashedPassword);
            if (!isMatch)
                throw new Error("Invalid password");
            const payload = {
                id: isMongoUser ? user._id : user.id,
                email: user.email,
                role: user.role,
            };
            return {
                user: {
                    id: payload.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            };
        });
    }
}
exports.UserService = UserService;
