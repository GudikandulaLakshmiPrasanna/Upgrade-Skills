import mongoose from "mongoose";

const subscribeSchema = new mongoose.Schema({
  userId: String,
  courseId: String,
  utrNumber: String,
  amount: Number,
  status: { type: String, default: "Pending" },
  isPaid: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Subscription", subscribeSchema);