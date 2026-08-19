import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('❌ MongoDB connection failed: MONGO_URI is not defined. Please set MONGO_URI in your .env file.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.error('   - Check that MongoDB is running and reachable at the address in MONGO_URI');
    console.error('   - Example: mongodb://127.0.0.1:27017/ecommerce');
    process.exit(1);
  }
};
export default connectDB;