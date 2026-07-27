import express from "express";
import { handleSubscription } from "../controller/subscribe.controller.js";

const router = express.Router();

// 🎯 /api/subscribe ఎండ్‌పాయింట్ కి కంట్రోలర్‌ని లింక్ చేస్తున్నాం
router.post("/", handleSubscription);

export default router;