import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        const connectDB = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB succesfully connected: ${connectDB.connection.host}`);
    }   catch(err){
        console.error(`Error: ${err.message}`);
        process.exit(1);
    } 
};           