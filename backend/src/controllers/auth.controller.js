const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerController(req, res) {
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
    password: await bcrypt.hash(password, 10),
  });

  const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY);
  res.cookie("token", token);

  return res.status(201).json({
    message: "User created successfully",
    user,
  });
}

async function loginController(req, res) {
  const { username, password } = req.body;
  const isUser = await userModel.findOne({
    username: username,
  });
  if (!isUser) {
    return res.status(400).json({
      message: "User does not exist",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, isUser.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid password",
    });
  }

  const token = jwt.sign({ id: isUser._id }, process.env.SECRET_KEY);
  res.cookie("token", token);

  return res.status(200).json({
    message: "User logged in successfully",
    user: isUser,
  });
}

module.exports = {
  registerController,
  loginController,
};
