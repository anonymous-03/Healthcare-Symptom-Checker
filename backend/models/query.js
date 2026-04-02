const mongoose = require('mongoose');

const querySchema = new mongoose.Schema({
  symptoms: { type: String, required: true },
  analysis: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Query', querySchema);