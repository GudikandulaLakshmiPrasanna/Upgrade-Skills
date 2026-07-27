import express from "express";
import { signup, login } from "../controller/user.controller.js";

const router = express.Router();

router.post("/signup", signup); // http://localhost:5001/user/signup
router.post("/login", login);   // http://localhost:5001/user/login

export default router;