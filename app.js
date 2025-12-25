const express = require("express");
const app = express();
const db = require("./db/config");
const router = express.Router();
const path = require("path");
require("dotenv").config();

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

db();

app.use("/", require("./router"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});