import Ticket from "../models/Ticket.js";

import mongoose from "mongoose";


// CREATE TICKET

export const createTicket = async (req, res) => {

    try {

        const {

            customerName,
            customerEmail,
            subject,
            description,
            priority

        } = req.body;

        // Validation

        if (

            !customerName ||

            !customerEmail ||

            !subject ||

            !description ||

            !priority

        ) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        // Email validation

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(customerEmail)) {

            return res.status(400).json({

                success: false,

                message: "Please enter a valid email"

            });

        }

        // Create ticket

        const ticket = await Ticket.create({

            customerName,

            customerEmail,

            subject,

            description,

            priority,

            status: "Open",

            user: req.user._id

        });

        res.status(201).json({

            success: true,

            message: "Ticket created successfully",

            ticket

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// GET ALL TICKETS

export const getTickets = async (req, res) => {

    try {

        const tickets = await Ticket.find({

            user: req.user._id

        }).sort({

            createdAt: -1

        });

        res.status(200).json({

            success: true,

            count: tickets.length,

            tickets

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// GET SINGLE TICKET

export const getTicketById = async (req, res) => {

    try {

        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid ticket ID"

            });

        }

        const ticket = await Ticket.findOne({

            _id: id,

            user: req.user._id

        });

        if (!ticket) {

            return res.status(404).json({

                success: false,

                message: "Ticket not found"

            });

        }

        res.status(200).json({

            success: true,

            ticket

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// UPDATE TICKET

export const updateTicket = async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid ticket ID"

            });

        }

        // Validate status

        const allowedStatuses = [

            "Open",

            "In Progress",

            "Resolved"

        ];

        if (!allowedStatuses.includes(status)) {

            return res.status(400).json({

                success: false,

                message: "Invalid ticket status"

            });

        }

        // Update only the logged-in user's ticket

        const ticket = await Ticket.findOneAndUpdate(

            {

                _id: id,

                user: req.user._id

            },

            {

                $set: { status }

            },

            {

                new: true,

                runValidators: true

            }

        );

        if (!ticket) {

            return res.status(404).json({

                success: false,

                message: "Ticket not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Ticket updated successfully",

            ticket

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// DELETE TICKET

export const deleteTicket = async (req, res) => {

    try {

        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid ticket ID"

            });

        }

        const ticket = await Ticket.findOneAndDelete({

            _id: id,

            user: req.user._id

        });

        if (!ticket) {

            return res.status(404).json({

                success: false,

                message: "Ticket not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Ticket deleted successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};