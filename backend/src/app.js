const express = require("express");
const cookieParser = require("cookie-parser");
const router = require("./routes/auth.routes");

const app = express();
app.use(cookieParser());

app.use(express.json());
app.use("/auth", router);
module.exports = app;
