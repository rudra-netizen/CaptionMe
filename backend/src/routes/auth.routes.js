const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const router = express.Router();
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const isUser = await userModel.findOne({
    username: username,
  });
  if (isUser) {
    return res.status(400).json({
      message: "User already exists",
    });
  }
  const user = await userModel.create({
    username: username,
    password: password,
  });

  const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY);
  res.cookie("token", token);

  return res.status(201).json({
    message: "User created successfully",
    user,
    token,
  });
});

module.exports = router;
