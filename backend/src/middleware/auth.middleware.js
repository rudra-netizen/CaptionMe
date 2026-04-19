const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized Access",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const user = await userModel.findOne({
      _id: decoded.id,
    });
    req.user = user;
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
  next();
}

module.exports = authMiddleware;
