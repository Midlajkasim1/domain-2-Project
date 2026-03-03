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
exports.startApp = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_mongo_1 = require("./config/db.mongo");
const db_pg_1 = require("./config/db.pg");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/api/users", user_routes_1.default);
app.use("/api/admin", admin_routes_1.default);
const startApp = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log("Connecting Mongo...");
    yield db_mongo_1.mongoConnection.connect();
    console.log("Mongo connected. Now connecting Postgres...");
    yield db_pg_1.postgresConnection.connect();
    console.log("Both DBs connected");
    yield db_pg_1.postgresConnection.sequelize.sync({ alter: true });
    console.log("Both databases are ready.");
});
exports.startApp = startApp;
exports.default = app;
