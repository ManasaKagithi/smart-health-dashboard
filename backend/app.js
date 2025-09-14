const express = require('express');
const fs = require('fs');
const csv = require('csv-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const predictRoutes = require('./routes/predictRoutes');

const app = express();

// ✅ Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Allow frontend access
  credentials: true
}));
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/smarthealth', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ Connected to MongoDB');
}).catch((err) => {
  console.error('❌ MongoDB connection error:', err);
});

// ✅ Load CSV data
const waterData = [];

fs.createReadStream('../ml-models/data/water_quality.csv')
  .pipe(csv())
  .on('data', (row) => {
    waterData.push(row);
  })
  .on('end', () => {
    console.log('✅ CSV file successfully processed');
  });

// ✅ Routes
app.use('/api/auth', authRoutes);       // Login & Register
app.use('/api/predict', predictRoutes); // ML predictions

app.get('/api/water', (req, res) => {
  res.json(waterData);
});

app.get('/', (req, res) => {
  res.send('🌐 Backend is running');
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
