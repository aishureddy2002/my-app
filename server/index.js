import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());               // Enable CORS for all origins (good for dev)
app.use(express.json());       // Parse JSON body
app.use('/tasks', taskRoutes); // Routes for /tasks endpoints

mongoose
  .connect(process.env.MONGO_URI) // Connect to MongoDB using .env variable
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => console.error(err));
