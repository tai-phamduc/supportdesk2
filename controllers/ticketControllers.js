const asyncHandler = require("express-async-handler")
const Ticket = require("../models/ticketModel")
const User = require("../models/userModel")

const createTicket = asyncHandler(async (req, res) => {
  const { product, description } = req.body
  if (!product || !description) {
    res.status(400)
    throw new Error("Please provide all fields")
  }
  const newTicketObject = {
    product,
    description,
    user: req.user._id
  }
  try {
    const newTicket = await Ticket.create(newTicketObject)
    if (newTicket) {
      res.status(201).json(newTicket)
    } else {
      res.status(500)
      throw new Error("Cannot create new ticket at the moment")
    }
  } catch (error) {
    res.status(500)
    throw new Error("Cannot create new ticket at the moment")
  }
})

const getTickets = asyncHandler(async (req, res) => {
  try {
    const response = await Ticket.find({user: req.user._id})
    res.status(200).json(response)
  } catch (error) {
    res.status(500)
    throw new Error("Can not load tickets")
  }
})

const getTicket = asyncHandler(async (req, res) => {
  const { id } = req.params
  try {
    const ticket = await Ticket.findById(id)

    if (!ticket) {
      res.status(404);
      throw new Error("Ticket not found");
    }

    if (ticket.user.toString() !== req.user.id) {
      res.status(400);
      throw new Error("Unauthorized");
    }

    res.json(ticket);
  } catch (error) {
    res.status(400)
    throw new Error("Unauthorized");
  }
})

const updateTicket = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const ticket = await Ticket.findById(id);
    
  if (!ticket) {
    res.status(404);
    throw new Error("Ticket not found");
  }

  const updatedTicket = await Ticket.findByIdAndUpdate(id, req.body, { new: true })

  res.status(200).json(updatedTicket)
});

const deleteTicket = asyncHandler(async (req, res) => {
  res.send("delete ticket")
})

module.exports = {
  createTicket,
  getTickets,
  getTicket,
  updateTicket,
  deleteTicket
}