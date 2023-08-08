const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL, {
      useUnifiedTopology:true,
    })
    console.log(`mongo db connected ${conn.connection.host}`);
  } catch (error) {
    console.log(`error is : ${error.message}`);
    process.exit();
  }
}

module.exports = connectDB;