import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware";
import { isAdmin } from "../middlewares/role.middleware";
import * as adminController from "../controller/admin.controller";

const router = express.Router();

router.use(verifyJWT, isAdmin);

router.get("/users", adminController.getUsers); 

router.put('/users/:id',adminController.updateUser);

router.delete('/users/:id',adminController.deleteUser);
export default router;
