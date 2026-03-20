const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
// ---------------- IMPORT ROUTES ----------------
const authRoutes = require("./routes/auth/authRoutes");
const jobSeekerRoutes = require("./routes/jobSeeker/jobSeekerRoutes");
const resumeRoutes = require("./routes/jobSeeker/resumeRoutes");
const employerRoutes = require("./routes/employer/employerRoutes");
const jobRoutes = require("./routes/job/jobRoutes");
const applicationRoutes = require("./routes/application/applicationRoutes");
const userRoutes = require("./routes/user/userRoutes");

// Load env
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ---------------- CONNECT DB ----------------

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("💚 MongoDB Connected Successfully 💚 "))
.catch(err => console.log(err));


// ---------------- USE ROUTES ----------------

app.use("/api/auth", authRoutes);

app.use("/api/jobseeker", jobSeekerRoutes);
app.use("/api/resume", resumeRoutes);

app.use("/api/employer", employerRoutes);

app.use("/api/jobs", jobRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/user", userRoutes);

// AI Routes
const aiRoutes = require("./routes/ai/aiRoutes");
app.use("/api/ai", aiRoutes);

// ---------------- TEST ROUTE ----------------

app.get("/", (req,res)=>{
  res.send("API Running");
});

// ---------------- START SERVER ----------------

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
  console.log(`Server running on port http://localhost:${PORT} 🚀`);
});