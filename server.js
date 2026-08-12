const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");


dotenv.config();

const app = express();


// Connect MongoDB
connectDB();


// Middleware
app.use(
  cors({
    origin: "https://studyabroad-frontend-git-main-tefin-boses-projects.vercel.app",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());


// Authentication routes
app.use("/api/auth", authRoutes);


// Enquiry routes
app.use("/api", enquiryRoutes);


// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Study Abroad API is running",
  });
});


// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});