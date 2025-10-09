const mongoose = require('mongoose');

// Define the schema for the registration collection
const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,   // removes extra spaces before/after name
  },
  email: {
    type: String,
    trim: true,   // removes extra spaces before/after email
  },
});

// Export the model so it can be used elsewhere in the app
module.exports = mongoose.model('Registration', registrationSchema);
