import { Router } from "express";
import { createUser, getUserInfoHandler, loginhandler } from "../controller/userController.js";
import { get } from "http";
const userRouter = Router();
userRouter.post("/register", createUser);
userRouter.post("/login", loginhandler);
userRouter.get("/me", getUserInfoHandler)
export default userRouter;
