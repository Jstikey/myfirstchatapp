const express = require("express");
const app = express();

// app.get("/", (req, res) => {
//   res.send("hello world");
// });

// app.set("PORT", 3000);

// app.get("/products/:id", (req, res) => {
//   const id = req.params.id;
//   console.log(id);
//   let product;
//   const products = [
//     { id: 1, name: "product 1" },
//     { id: 2, name: "product 2" },
//     { id: 3, name: "product 3" },
//   ];

//   const productToFind = products.find((product) => product.id === Number(id));

//   if (id) {
//     product = productToFind;
//   } else {
//     product = products;
//   }

//   res.json({ product });
// });

// app.listen(app.get("PORT"), (error) => {
//   if (!error) {
//     console.log(`server is running on port: ${app.get("PORT")}`);
//   } else {
//     throw new error();
//   }
// });

// let product = [{ name: 1 }, { name: 1 }, { name: 2 }, { name: 3 }, { name: 0 }];

// const sum = product.reduce((a, b) => a + b.name, 0);

// console.log(sum);

app.set("PORT", 3000);
const requestTimeStampLogger = (req, res, next) => {
  const timeStamp = new Date().toISOString();
  console.log(`${timeStamp} from ${req.method} to ${req.url}`);
  next();
};

app.use(requestTimeStampLogger);

app.get("/", (req, res) => {
  res.send("home page");
});

app.get("/about", (req, res) => {
  res.send("/about page");
});
app.listen(app.get("PORT"), (err) => {
  if (err) {
    console.error(err);
    return;
  }

  console.error(`server is running on PORT: ${app.get("PORT")}`);
});
