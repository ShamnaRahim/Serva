// server/connection.js

// server/connection.js
// server/config/connection.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/servaDB', {
      
      useNewUrlParser: true,
      useUnifiedTopology: true,
      
    });
    console.log('✅ Mongoose Connected to MongoDB');
    console.log(`✅ Mongoose connected to DB: ${mongoose.connection.name}`);

  } catch (err) {
    console.error('❌ Mongoose connection error:', err);
    process.exit(1);
  }
};

module.exports = { connectDB };


/*const { MongoClient } = require('mongodb');
const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);
let db;

async function connectDB() {
  await client.connect();
  db = client.db('servaDB');
  return db;
}

module.exports = connectDB;*/
