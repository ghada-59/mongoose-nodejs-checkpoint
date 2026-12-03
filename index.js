const { connectDB, disconnectDB } = require('./config/database');
const personOperations = require('./operations/personOperations');

// Export the database helpers and all checkpoint operations for reuse or testing.
module.exports = {
  connectDB,
  disconnectDB,
  ...personOperations
};

// When this file is run directly, verify that the database connection works.
// Requiring this file from another module will not start a database connection.
if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      console.log('The Mongoose checkpoint is ready. Run "npm run demo" to test CRUD operations.');
    } catch (error) {
      console.error('Database connection failed:', error.message);
      process.exitCode = 1;
    } finally {
      await disconnectDB();
    }
  })();
}
