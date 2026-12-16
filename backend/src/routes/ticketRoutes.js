import express from "express";

import protect from "../middlewares/authMiddleware.js";

import {

    createTicket,

    getTickets,

    getTicketById,

    updateTicket,

    deleteTicket

} from "../controllers/ticketController.js";

const router = express.Router();

// All routes are protected

router.post("/", protect, createTicket);

router.get("/", protect, getTickets);

router.get("/:id", protect, getTicketById);

router.put("/:id", protect, updateTicket);

router.delete("/:id", protect, deleteTicket);

export default router;