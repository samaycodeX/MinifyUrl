import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/mongoose.config.js';
import urlRoutes from './routes/url.route.js';  
import QrRoutes from './routes/qr.route.js'  
import userRoutes from './routes/user.route.js';
import cookieParser from "cookie-parser";
import cors from "cors";    

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
    origin:'http://localhost:5173', 
    credentials:true
}

app.use(cors(corsOptions));

app.use("", urlRoutes);
app.use("", QrRoutes )
app.use("/api/v1/user", userRoutes);


const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});