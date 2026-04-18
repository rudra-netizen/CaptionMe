const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("connected to the database successfully");
    })
    .catch((err) => {
      console.log("error connecting to the database", err);
    });
}

module.exports = connectDB;
