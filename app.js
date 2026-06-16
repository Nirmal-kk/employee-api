const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Employee Management System");
});

app.get("/employees", (req, res) => {
    res.json([
        {id:1,name:"John"},
        {id:2,name:"Mary"}
    ]);
});

app.listen(3000, () => {
    console.log("Server running");
});