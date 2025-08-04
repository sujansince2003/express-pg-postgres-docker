import { Router } from "express";
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../controllers/userController";
import validateUserInput from "../middlewares/inputValidator";

const router = Router()

router.post("/user", validateUserInput, createUser);
router.get("/user", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/user/:id", validateUserInput, updateUser);
router.delete("/user/:id", deleteUser);


export default router;