import express from "express";
import {Register,login} from "../controller/auth.js";

const authRouter =express.Router();

authRouter.post("/api/register",Register);
authRouter.post("/api/login",login);
export default authRouter;