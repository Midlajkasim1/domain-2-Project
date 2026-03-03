import express from 'express';
import { login, register,logout } from '../controller/user.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { isAdmin } from '../middlewares/role.middleware';
import {  Response } from "express";
const router = express.Router();

router.post('/register',register);
router.post('/',login)
router.post('/logout', logout);
router.get("/dashboard", verifyJWT, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin!" });
});
router.get('/verify-auth', verifyJWT, (req: any, res: Response) => {
  res.json({ 
    user:{
       id:req.user.id,
      name:req.user.name,
    email:req.user.email,
    role:req.user.role
    },
    msg: "Authenticated" 
  });
});
export default router;
