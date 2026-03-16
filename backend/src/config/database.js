import mongoose from 'mongoose';

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // In development, don't exit the process so the server can still start
    // (useful when MongoDB Atlas is temporarily unreachable). Callers should
    // handle lack of DB connection where appropriate.
    return null;
  }
};

export default connectDatabase;
