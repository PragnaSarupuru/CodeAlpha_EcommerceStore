const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

app.listen(5000, () => {
    console.log("Server Started on Port 5000");
});