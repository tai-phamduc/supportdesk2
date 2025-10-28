const { Schema, model } = require("mongoose")

const noteSchema = new Schema({
  text: { type: String, required: [true, "Please provide text"] },
  isStaff: { type: Boolean , required: true, default: false},
  staffID: { type: String },
  ticket: { type: Schema.Types.ObjectId , ref: "Ticket", required: true}
}, {
  timestamps: true
})

const noteModel = model("Note", noteSchema)

module.exports = noteModel