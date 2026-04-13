import express from "express";
import { getAllUsers, getUserById, createUser, updateUser, deleteUser } from "../controller/users.js";
import protect from "../middleware/auth.js"

const userRouter = express.Router();
userRouter.get("/api/getAllUsers",protect,getAllUsers);
userRouter.post("/api/createUser",createUser);
userRouter.get("/api/getUserById/:id",protect,getUserById);
userRouter.put("/api/updateUser/:id",protect,updateUser);
userRouter.delete("/api/deleteUser/:id",protect,deleteUser);


export default userRouter;

