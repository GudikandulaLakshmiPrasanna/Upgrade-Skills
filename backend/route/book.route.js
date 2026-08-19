import express from "express";
import { createBook, getBook } from "../controller/book.controller.js";

const router = express.Router();

// To add the book data ( IN Postman  POST method used)
router.post("/add", createBook); 

// To see the book data (Postman or Browser the GET method should used)
router.get("/", getBook); 

export default router;