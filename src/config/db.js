const mongoose = require("mongoose");

function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Server is connected to Database");
    })
    .catch((err) => {
      console.error("Error connecting to Database:", err.message);
      process.exit(1);
    });
}

module.exports = connectToDB;
