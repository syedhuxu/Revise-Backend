const mongoose = require("mongoose");

const ConnectToDb = () => {
  mongoose.connect(process.env.MONGO_URI).then(() => {});
};

module.exports = ConnectToDb;
