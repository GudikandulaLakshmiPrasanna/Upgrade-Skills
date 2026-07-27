import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors"; 
import bookRoutes from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import subscribeRoute from "./route/subscribe.route.js"; 
import { handleContactForm } from "./controller/contact.controller.js";
import CourseMaterial from "./model/CourseMaterial.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

// 🔒 CORS కాన్ఫిగరేషన్
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]
})); 
app.use(express.json());

const DB_URL = "mongodb://127.0.0.1:27017/ecommerce";

// 🔥 క్లీన్ బ్యాకెండ్ పేమెంట్ రూట్ (ఎలాంటి క్రాష్‌లు ఉండవు అన్నా)
app.post("/api/payment/order", (req, res) => {
  const { amount } = req.body; 
  console.log("📥 The amount got:", amount);
  return res.status(200).json({ success: true, message: "Amount received successfully" });
});

app.use("/api/books", bookRoutes);
app.use("/user", userRoute);
app.use("/api/subscribe", subscribeRoute);
app.post("/contact", handleContactForm);

mongoose.connect(DB_URL)
  .then(() => console.log("🔥 Connected to MongoDB Database!"))
  .catch((error) => console.error("❌ MongoDB Database Error:", error.message));

app.listen(port, () => {
  console.log(`🚀 Backend running on port ${port}`);
  app.get("/api/course-material/:courseId", async (req, res) => {
  try {
    const material = await CourseMaterial.findOne({ courseId: req.params.courseId });
    if (!material) {
      return res.status(404).json({ success: false, message: "నోట్స్ ఇంకా అప్‌లోడ్ చేయలేదు అన్నా!" });
    }
    return res.status(200).json({ success: true, material });
  } catch (error) {
    return res.status(500).json({ success: true, error: error.message });
  }
});
});