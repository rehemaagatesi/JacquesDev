import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../Model/User.js";

const getJwtSecret = () => process.env.JWT_SECRET || process.env.KEY;

const signToken = (userId) =>
  new Promise((resolve, reject) => {
    const jwtSecret = getJwtSecret();

    if (!jwtSecret) {
      reject(new Error("JWT secret is not configured"));
      return;
    }

    jwt.sign({ user: { id: userId } },jwtSecret,{ expiresIn: "5m" },(error, token) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(token);
      }
    );
  });

const register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if (!username || !email || !password) {
      return res.status(400).json({ msg: "Username, email, and password are required" });
    }

    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = await signToken(user.id);
    return res.status(201).json({ token, msg: "User registered successfully!" });
  } catch (error) {
    console.error(error.message);
    return res.status(500).send("Server Error");
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const token = await signToken(user.id);

    return res.json({ token, msg: "Logged in successfully!" });
  } catch (error) {
    console.error(error.message);
    return res.status(500).send("Server Error");
  }
};

const getAuthenticatedUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    return res.json(user);
  } catch (error) {
    console.error(error.message);
    return res.status(500).send("Server Error");
  }
};

export default {
  register,
  login,
  getAuthenticatedUser,
};
