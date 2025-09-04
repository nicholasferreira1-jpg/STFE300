// using "app", to call the express library, and using the console.log to print the code//
import express from "express";
import dotenv from "dotenv";
import { connectDb } from "/config/db.js";

dotenv.config();

const app = express();

app.get("/products", (req, res) => {
   // res.send("Server is ready123");//
});

console.log(process.env.MONGO_URI);

app.listen(5000, () => {
    console.log("Server started at http://localhost:5000");
})