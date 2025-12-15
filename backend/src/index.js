import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import connectDB from "./config/database.js";

const app = express();

const startServer = async () => {
  try {
    console.log("MONGODB_URI:", process.env.MONGODB_URI); 
    await connectDB();

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
