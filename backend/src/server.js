const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();

connectDB()
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/forms",           require("./routes/form"), require("./routes/submission"))


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT))

