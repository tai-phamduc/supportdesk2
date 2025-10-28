const express = require("express")
const router = express.Router()
const { createTicket, getTickets, getTicket, updateTicket, deleteTicket } = require("../controllers/ticketControllers")
const { protect } = require("../middleware/authMiddleware")
const noteRoutes = require("../routes/noteRoutes")
/*
  Create a new ticket       - POST /api/tickets
  Get all tickets           - GET /api/tickets
  Get a single ticket by ID - GET /api/tickets/:id
  Update a ticket by ID     - PUT /api/tickets/:id
  Delete a ticket by ID     - DELETE /api/tickets/:id
*/

router.post("/", protect, createTicket)

router.get("/", protect, getTickets)

router.get("/:id", protect, getTicket)

router.put("/:id", protect, updateTicket)

router.delete("/:id", protect, deleteTicket)

router.use("/:ticketId/notes", noteRoutes)

module.exports = router