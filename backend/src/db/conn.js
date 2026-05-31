import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
  try {
    mongoose.connect(process.env.DB_URL)
    .then(()=>console.log("database connected successfully"))
    .catch((e)=>console.error("error while connecting database: ",e));
  } catch (err) {
    console.error("Error: " + err.message);
    process.exit(1);
  }
};

export default connectDB;
