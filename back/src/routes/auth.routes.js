import express from 'express';
import userModel from '../models/user.model.js';
const authRouter = express.Router();

authRouter.post('/register',async (req,res)=>{
  const {username,password} = req.body;
  const user = await userModel.create({
    username,
    password
  });
  res.status(201).json({
    message:"User created",
    user:user,
  });
});

export default authRouter;