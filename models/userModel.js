// @Note: A schema decides or describes the fields you will have in a document... 
// while the model is the compilation of schema and ensures that any data moving in or out must conform to that schema
const { Schema, model } = require("mongoose")
const userSchema = new Schema({
  name: { type: String, required: [true, "Please add a name"] },
  email: { type: String, required: [true, "Please add an email"], unique: true},
  password: { type: String, required: [true, "Please add a password"] },
  isAdmin: { type: Boolean, required: true, default: false}
}, {timestamps: true})
const User = model("User", userSchema)
module.exports = User
