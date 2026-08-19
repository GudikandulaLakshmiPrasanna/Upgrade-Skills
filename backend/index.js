import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');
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

// Cors configuration
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]
})); 
app.use(express.json());

// Fetching DB URL from .env file
const MongoDBURI = process.env.MONGODB_URI;

// Simple Inline Schema for Payment Transactions
const paymentSchema = new mongoose.Schema({
  courseName: String,
  amount: Number,
  transactionId: String,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});
const Payment = mongoose.models.Payment || mongoose.model("Payment", paymentSchema);

// Existing Payment Order Route
app.post("/api/payment/order", (req, res) => {
  const { amount } = req.body; 
  console.log("📥 The amount got:", amount);
  return res.status(200).json({ success: true, message: "Amount received successfully" });
});

// 🔥 Added Missing Manual Verification Route (Fixes 404 Error)
app.post("/api/payment/verify-manual", async (req, res) => {
  try {
    const { courseName, amount, transactionId } = req.body;
    console.log("📥 Received Payment UTR:", { courseName, amount, transactionId });

    const newPayment = new Payment({
      courseName,
      amount,
      transactionId,
      status: "Pending"
    });

    await newPayment.save();

    return res.status(200).json({
      success: true,
      message: "Payment recorded successfully and pending verification"
    });
  } catch (error) {
    console.error("❌ Payment Save Error:", error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});

app.use("/api/books", bookRoutes);
app.use("/user", userRoute);
app.use("/api/subscribe", subscribeRoute);
app.post("/contact", handleContactForm);

// Course Material Route (Single)
app.get("/api/course-material/:courseId", async (req, res) => {
  try {
    const material = await CourseMaterial.findOne({ courseId: req.params.courseId });
    if (!material) {
      return res.status(404).json({ success: false, message: "The notes is not updated yet" });
    }
    return res.status(200).json({ success: true, material });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 🔥 Added Fallback Course Material Route (Plural variant to prevent 404)
app.get("/api/course-materials/:courseId", async (req, res) => {
  try {
    const material = await CourseMaterial.findOne({ courseId: req.params.courseId });
    if (!material) {
      return res.status(404).json({ success: false, message: "The notes is not updated yet" });
    }
    return res.status(200).json({ success: true, material });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// MongoDB Atlas Connection
mongoose.connect(MongoDBURI)
  .then(() => console.log("🔥 Connected to MongoDB Database!"))
  .catch((error) => console.error("❌ MongoDB Database Error:", error.message));

app.listen(port, () => {
  console.log(`🚀 Backend running on port ${port}`);
});