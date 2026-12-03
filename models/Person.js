const mongoose = require('mongoose');

// Define the Person structure using basic Mongoose schema types.
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    min: 0
  },
  favoriteFoods: {
    type: [String],
    default: []
  }
});

// Reuse the model if it has already been registered (useful in test environments).
const Person = mongoose.models.Person || mongoose.model('Person', personSchema);

module.exports = Person;
