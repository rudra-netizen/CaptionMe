const express = require("express");
const cookieParser = require("cookie-parser");
const router = require("./routes/auth.routes");
const Postrouter = require("./routes/post.routes");

const app = express();
app.use(cookieParser());

app.use(express.json());
app.use("/api/auth", router);
app.use("/api", Postrouter);
module.exports = app;
