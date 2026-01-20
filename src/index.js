require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// System Status
app.get('/status', (req, res) => {
  res.json({
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage(),
    version: process.version
  });
});

// Mock Predict Endpoint
app.post('/predict', (req, res) => {
  const { input } = req.body;
  if (!input) {
    return res.status(400).json({ error: 'Input required' });
  }
  
  // Mock inference logic
  const prediction = {
    input,
    output: `Predicted value for ${input}`,
    confidence: 0.95 + Math.random() * 0.04
  };
  
  res.json(prediction);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app; // Export for testing
