require("dotenv").config();
const express = require("express");
const connectToDb = require("./dataase/db");
const productRoute = require("./route/product-routes");
const bookRoute = require("./route/bookRoute");

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.use("/api/product", productRoute);
app.use("/api/book", bookRoute);

const startServer = async () => {
  try {
    await connectToDb();
    app.listen(PORT, (err) => {
      if (err) {
        throw new Error(err);
        return;
      } else {
        console.log(`server is running on PORT: ${PORT}`);
      }
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
