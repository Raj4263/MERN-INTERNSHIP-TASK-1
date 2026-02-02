const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. MongoDB Connection
// Connects to the 'mern_task' database as seen in your Compass screenshot
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_task')
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.error("Connection Error: ", err));

// 2. Job Schema 
// Defined to match the fields in your Compass document
const jobSchema = new mongoose.Schema({
  company: String,
  logo: String,
  postedTime: String,
  title: String,
  type: String,
  level: String,
  location: String,
  salary: String
});

// 3. Mongoose Model
// CRITICAL FIX: The 3rd argument 'Job-data' forces Mongoose to use your exact collection name
const Job = mongoose.model('Job', jobSchema, 'Job-data');

// 4. API Routes
// This route will serve the data you see in MongoDB Compass
app.get("/api/Job-data", async (req, res) => {
  try {
    const products = await Job.find();
    res.json(products); 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 5. Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Test your API at: http://localhost:${PORT}/api/Job-data`);
});