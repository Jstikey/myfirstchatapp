const mnogDb = require("mongoose");

const connectToDb = async () => {
  try {
    await mnogDb.connect(process.env.MONGOURL);
    console.log("data base connected successfully");
  } catch (error) {
    console.log(error);
    throw new Error("some thing went wrong");
  }
};

module.exports = connectToDb;
