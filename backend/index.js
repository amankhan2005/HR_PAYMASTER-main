 const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Load .env variables

const User = require("./models/User");
const userrouter = require("./routes/userRoute");
const adminRoutes = require("./routes/adminroute");
const queryRoute = require("./routes/queryRoute");
const enquiryRoutes = require('./routes/enquiryRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const salrouter = require("./routes/salroute");
const attendanceRoutes = require('./routes/attendanceRoutes');
const connectmongo = require('./database/db');

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectmongo()
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use('/feedback', feedbackRoutes);
app.use('/admin', adminRoutes);
app.use('/sal', salrouter);
app.use('/enquiry', enquiryRoutes);
app.use('/complaint', complaintRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/query', queryRoute); // Prefix added
app.use('/user', userrouter);  // Prefix added

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
