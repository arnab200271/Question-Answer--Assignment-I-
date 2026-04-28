require("dotenv").config();
const express = require("express");

const Databaseconnection = require("./app/config/db.connect");
const app = express();
Databaseconnection();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//Router
const Router = require('./app/router/Index')
app.use(Router)

const PORT = 9988;
app.listen(PORT, () => {
  console.log("serever running on", PORT);
});
