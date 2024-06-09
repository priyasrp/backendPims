const mongoose = require('mongoose');
const connectionString = "mongodb+srv://demoproject:!QAZ1qaz%40WSX2wsx@cluster0.qzopqjz.mongodb.net/clg_project";
const connect = async () => {
  try {
      await mongoose.connect(connectionString, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
      });
      console.log('Connected to MongoDB');
  } catch (error) {
      console.error('Connection to MongoDB failed:', error);
  }
};

module.exports = { connect };
