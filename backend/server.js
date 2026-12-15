import express from "express";

import dotenv from "dotenv";

import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";

import ticketRoutes from "./routes/ticketRoutes.js";


// Load environment variables

dotenv.config();


// Create Express application

const app = express();


// Connect MongoDB

connectDB();


// Middlewares

app.use(cors({

    origin: "http://localhost:5173"

}));

app.use(express.json());

app.use(express.urlencoded({

    extended: true

}));


// Home Route

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Support Ticket Management API is running"

    });

});


// Authentication Routes

app.use("/api/auth", authRoutes);


// Ticket Routes

app.use("/api/tickets", ticketRoutes);


// Not Found Route

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "API endpoint not found"

    });

});


// Global Error Handler

app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({

        success: false,

        message: "Internal Server Error"

    });

});


// Start Server

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});