const path = require("path")
const express = require("express")
const dotenv = require("dotenv").config()
const PORT = process.env.NODE_PORT || 5000
const { errorHandler } = require("./middleware/errorMiddleware")
const mongoose = require("mongoose")
const colors = require("colors")
const connectDB = require("./config/db")

const userRoutes = require("./routes/userRoutes")
const ticketRoutes = require("./routes/ticketRoutes")

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use("/api/users", userRoutes)

app.use("/api/tickets", ticketRoutes)

// server fontend
if (process.env.NODE_ENV === "production") {
  // set build folder as static
  app.use(express.static(path.join(__dirname, "../frontend/build")))

  app.get("*", (req, res) => {
    res.sendFile(__dirname, "../", "frontend", "build", "index.html")
  })
} else {
  app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to Support Desk API" })
  })
}

app.use(errorHandler)

app.listen(PORT, () => {
  console.log("Listening at port " + PORT)
})

module.exports = app