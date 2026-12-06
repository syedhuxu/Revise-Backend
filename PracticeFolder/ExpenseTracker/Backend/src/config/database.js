const mongoose = require("mongoose");

const ConnectToDb = () => {
  mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to DB");
  });
};

module.exports = ConnectToDb;
