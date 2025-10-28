const { Schema, model } = require("mongoose")

const ticketSchema = new Schema({
  product: { type: String, enum: ["iPhone", "iPad", "iMac", "AirPods"], required: [true, "Please provide a product"]},
  description: { type: String, required: [true, "Please provide a description"] },
  status: { type: String, required: true, default: "new", enum: ["new", "open", "closed"]},
  user: { type: Schema.Types.ObjectId, ref: "User", required: true},
}, { timestamps: true})

const ticketModel = model("Ticket", ticketSchema)

module.exports = ticketModel