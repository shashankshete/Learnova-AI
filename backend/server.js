require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect Cloud/Local Database
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Mount API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/roadmap', require('./routes/roadmapRoutes'));
app.use('/api/progress', require('./routes/progressRoutes'));

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('SERVER GLOBAL EXCEPTION:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'An unexpected server error occurred'
  });
});

// Startup Listening
const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Learnova AI backend server running on port ${PORT}`);
  });
}

module.exports = app;

