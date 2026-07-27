import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // ఒక ఈమెయిల్‌తో ఒకరే ఉండాలి
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);
export default User;