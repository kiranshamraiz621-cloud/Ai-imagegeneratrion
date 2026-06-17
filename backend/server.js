// ---------------------- DNS FIX (SAB SE OOPER) ----------------------
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

// ---------------------- REST OF CODE ----------------------
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

mongoose.set('strictQuery', false);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoOptions = {
  family: 4,
  serverSelectionTimeoutMS: 15000,
  socketTimeoutMS: 45000,
  retryWrites: true,
};

if (!process.env.MONGO_URI) {
  console.error('❌ MONGO_URI is missing from the .env file');
} else {
  mongoose
    .connect(process.env.MONGO_URI, mongoOptions)
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch((err) => {
      console.error('❌ MongoDB connection error:', err.message);
      console.error('👉 Check your Atlas whitelist, username/password, and cluster URI.');
    });
}

// Test Route
app.get('/', (req, res) => {
  res.send('🚀 Backend server is running!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});