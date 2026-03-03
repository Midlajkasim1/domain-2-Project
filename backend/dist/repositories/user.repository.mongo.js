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
exports.UserMongoRepository = void 0;
const user_mongo_1 = require("../models/user.mongo");
class UserMongoRepository {
    create(user) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield new user_mongo_1.UserMongo(user).save();
        });
    }
    findByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_mongo_1.UserMongo.findOne({ email });
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_mongo_1.UserMongo.findOne({ sqlId: id });
        });
    }
    update(id, user) {
        return __awaiter(this, void 0, void 0, function* () {
            const mongoUser = yield user_mongo_1.UserMongo.findOne({ sqlId: id });
            if (!mongoUser)
                throw new Error("User not found in MongoDB");
            if (user.email) {
                const existingUser = yield user_mongo_1.UserMongo.findOne({
                    email: user.email,
                    _id: { $ne: mongoUser._id }
                });
                if (existingUser)
                    throw new Error("Email already exists");
            }
            return yield user_mongo_1.UserMongo.findByIdAndUpdate(mongoUser._id, user, { new: true });
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const mongoUser = yield user_mongo_1.UserMongo.findOne({ sqlId: id });
            if (!mongoUser)
                throw new Error("User not found in MongoDB");
            return yield user_mongo_1.UserMongo.findByIdAndDelete(mongoUser._id);
        });
    }
}
exports.UserMongoRepository = UserMongoRepository;
