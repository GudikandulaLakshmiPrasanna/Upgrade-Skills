import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";

// 1. SIGN UP (New user account creation)
export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // checking the email existence
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "Email is Already Registered!" });
    }

    // password safely hash (Encrypt) doing
    const hashPassword = await bcryptjs.hash(password, 10);

    const createdUser = new User({
      fullname,
      email,
      password: hashPassword,
    });

    await createdUser.save();
    res.status(201).json({ message: "User Registraction was Success!" });
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "In server there was a mistake!" });
  }
};

// 2. SIGN IN 
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // user is present or there thorough emaail checking
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email or password is wrong!" });
    }

    //  user password or hash password matchng or not checking
    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Email or Password is wrong!" });
    }

    // login success means user details are sended expect password
    res.status(200).json({
      message: "Login Success!",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "The mistake was happend in the server!" });
  }
};