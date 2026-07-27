import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // only one email with that one person should be there
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);
export default User;