import User from "../models/User.js";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

// LOGIN USER

export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check required fields

        if (!email || !password) {

            return res.status(400).json({

                success: false,
                message: "Email and password are required"

            });

        }

        // Find user

        const user = await User.findOne({

            email: email.trim().toLowerCase()

        });

        if (!user) {

            return res.status(401).json({

                success: false,
                message: "Invalid email or password"

            });

        }

        // Compare password

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,
                message: "Invalid email or password"

            });

        }

        // Generate JWT token

        const token = jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }

        );

        // Send response

        res.status(200).json({

            success: true,

            message: "Login successful",

            token,

            user: {

                id: user._id,

                name: user.name,

                email: user.email

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};