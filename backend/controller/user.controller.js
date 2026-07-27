import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";

// 1. SIGN UP (కొత్త యూజర్ అకౌంట్ క్రియేషన్)
export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // ఈమెయిల్ ఆల్రెడీ ఉందో లేదో చెక్ చేస్తున్నాం
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "Email is Already Registered!" });
    }

    // పాస్‌వర్డ్‌ని భద్రంగా హ్యాష్ (Encrypt) చేస్తున్నాం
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

// 2. SIGN IN (లాగిన్ అవ్వడం)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // యూజర్ ఉన్నాడో లేదో ఈమెయిల్ ద్వారా వెతుకుతున్నాం
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email or password is wrong!" });
    }

    // యూజర్ కొట్టిన పాస్‌వర్డ్, డేటాబేస్ లోని హ్యాష్ పాస్‌వర్డ్ మ్యాచ్ అయిందో లేదో చూస్తాం
    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Email or Password is wrong!" });
    }

    // లాగిన్ సక్సెస్ అయితే యూజర్ డీటెయిల్స్ పంపుతాం (పాస్‌వర్డ్ తప్పించి)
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