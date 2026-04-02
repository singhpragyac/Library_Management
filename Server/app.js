import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
const app = express();
app.use(cors());


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

dotenv.config({path:"./config.env"});

app.use(express.json());
connectDB();

app.get("/", (req, res) => {
    res.send("<h4>Hello from Serverer</h4>")
});

// port 
const PORT = process.env.PORT || 8090;

// run listen
app.listen(PORT, () => {
    console.log(`Server Running on mode on port ${PORT}`.bgCyan.white);
});