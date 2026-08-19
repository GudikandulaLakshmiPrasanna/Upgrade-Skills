import express from "express";
import { handleSubscription } from "../controller/subscribe.controller.js";

const router = express.Router();

// 🎯 /api/subscribe for end point the control is linkend
router.post("/", handleSubscription);

export default router;