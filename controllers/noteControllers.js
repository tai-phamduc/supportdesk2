const asyncHandler = require("express-async-handler")
const Note = require("../models/noteModel")
const Ticket = require("../models/ticketModel")

const getNotes = asyncHandler(async (req, res) => {
  const { ticketId } = req.params

  const ticket = await Ticket.findById(ticketId)
  if (ticket.user.toString() !== req.user.id) {
    res.status(403)
    throw new Error("Unauthorized")
  }

  const notes = await Note.find({ticket: ticketId})
  res.status(200).json(notes)
})

const createNote = asyncHandler(async (req, res) => {
  const { text } = req.body
  const { ticketId } = req.params

  if (!text) {
    res.status(400)
    throw new Error("Please provide text field")
  }

  const ticket = await Ticket.findById(ticketId)
  if (ticket.user.toString() !== req.user.id) {
    res.status(403)
    throw new Error("Unauthorized")
  }
  
  const newNote = await Note.create({ text, ticket: ticketId})
  
  res.status(201).json(newNote)

})

module.exports = { getNotes, createNote }