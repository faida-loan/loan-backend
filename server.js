const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Loan STK Server Running...");
});

app.post("/stkpush", async (req, res) => {
    res.send("STK route working");
});

app.listen(process.env.PORT || 3000);
