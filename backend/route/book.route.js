import express from "express";
import { createBook, getBook } from "../controller/book.controller.js";

const router = express.Router();

// బుక్ డేటా యాడ్ చేయడానికి (Postman లో POST మెథడ్ వాడాలి)
router.post("/add", createBook); 

// బుక్స్ డేటా మొత్తం చూడటానికి (Postman లేదా Browser లో GET మెథడ్ వాడాలి)
router.get("/", getBook); 

export default router;