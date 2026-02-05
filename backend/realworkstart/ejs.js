const express = require("express");
const path = require("path");
const app = express();

//set view engine as ejs
app.set("view engine", "ejs");

//set directory for the views
app.set("views", path.join(__dirname, "views"));

const products = [
  { id: 1, title: "product 1" },
  { id: 2, title: "product 2" },
  { id: 3, title: "product 3" },
  { id: 4, title: "product 4" },
];

app.get("/", (req, res) => {
  res.render("home", { title: "Home Page", products: products });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Page" });
});

app.set("PORT", 3000);

app.listen(app.get("PORT"), () => {
  console.log(`server is listening on PORT: ${app.get("PORT")}`);
});
