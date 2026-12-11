const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); 
const authRoutes = require("./routes/authRoutes"); 
const app = express();
const documentRoutes = require("./routes/documentRoutes");
require("dotenv").config();
const connectDB = require("./config/db");
const dotenv = require("dotenv");

//Middleware
app.use(cors());

app.use(cors({
  origin: "http://localhost:5173", // React dev server's URL — check  terminal for the exact port Vite uses
  credentials: true,
}));
app.use("/api/document", documentRoutes);
app.use(express.json());
// Test route
app.get("/", (req, res) => {
    res.json({
        message: "AI Study Assistant Backend is running!"
    });
});
// Authentication routes 
app.use("/api", authRoutes);

// Connect to MongoDB
connectDB();
 mongoose 
.connect(process.env.MONGO_URI) 
.then(() => { 
    console.log("MongoDB connected successfully");

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set");
    await connectDB();
    app.listen(process.env.PORT, () => {  
    console.log(`Server running on port ${process.env.PORT}`);
}); 
  } 
  catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
startServer();

})
