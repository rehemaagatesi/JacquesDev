import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const token = req.header("x-auth-token");
  const jwtSecret = process.env.JWT_SECRET || process.env.KEY;

  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  if (!jwtSecret) {
    return res.status(500).json({ msg: "JWT secret is not configured" });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded.user;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Token is not valid" });
  }
};

export default auth;
