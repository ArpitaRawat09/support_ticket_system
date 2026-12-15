import dotenv from "dotenv";

dotenv.config();

import mongoose from "mongoose";

import bcrypt from "bcryptjs";

import User from "../models/User.js";

const createDefaultUser = async () => {

    try {

        // Connect MongoDB

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const email = process.env.DEFAULT_USER_EMAIL;

        const password = process.env.DEFAULT_USER_PASSWORD;

        const name = process.env.DEFAULT_USER_NAME || "Admin";

        if (!email || !password) {

            throw new Error(
                "Default user credentials are missing in .env"
            );

        }

        // Check existing user

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            console.log("Default user already exists");

            return;

        }

        // Hash password

        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user

        await User.create({

            name,

            email,

            password: hashedPassword

        });

        console.log("Default user created successfully");

        console.log("Email:", email);

        console.log("Password:", password);

    } catch (error) {

        console.error("Error:", error.message);

        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

    }

};

createDefaultUser();