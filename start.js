// Load env
require('dotenv').config();
console.log('Database URI:', process.env.DATABASE);

const mongoose = require('mongoose');
const app = require('./app');

// Connect (modern Mongoose—no deprecated options)
mongoose.connect(process.env.DATABASE);

mongoose.connection
  .on('open', () => console.log('✅ Mongoose connection open'))
  .on('error', (err) => console.error('❌ Mongo error:', err.message));

// Ensure models are registered (optional if you import in routes)
require('./models/Registration');

// Pick a port (allow override via .env)
const port = process.env.PORT || 3000;

// Start server; log using the known `port` instead of server.address()
const server = app.listen(port, () => {
  console.log(`🚀 Express is running on port ${port}`);
});

// Catch “port in use” and other listen errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`⚠️ Port ${port} is already in use. Stop the other process or set PORT in .env.`);
  } else {
    console.error('Server error:', err);
  }
});
