// Load the private environment variables from the .env file.
require('dotenv').config();

const mongoose = require('mongoose');

/**
 * Connect to the MongoDB database using the MONGO_URI environment variable.
 * The modern Mongoose API no longer needs useNewUrlParser or useUnifiedTopology.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  // Stop early with a clear message when the connection string is missing.
  if (!mongoUri) {
    throw new Error(
      'MONGO_URI is missing. Create a .env file from .env.example and add your MongoDB URI.'
    );
  }

  // mongoose.connect() returns a Promise in current Mongoose versions.
  await mongoose.connect(mongoUri);
  console.log('MongoDB connection established successfully.');

  return mongoose.connection;
}

/** Close the MongoDB connection cleanly. */
async function disconnectDB() {
  await mongoose.disconnect();
}

module.exports = { connectDB, disconnectDB };
