import express from "express";
import authController from "../Controller/authController.js";
import auth from "../Middleware/auth.js";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/user", auth, authController.getAuthenticatedUser);

export default router;
