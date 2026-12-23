const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to StyleLane Backend!");
});

app.listen(5000, () => {
    console.log("StyleLane Backend running on port 5000");
});