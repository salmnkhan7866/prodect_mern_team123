import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import productRoute from './routes/productRoute.js';
import cors from 'cors';
import bodyParser from 'body-parser';

dotenv.config();
const port = process.env.PORT || 8000
const mongodbUrl = process.env.mongodbUrl || 'mongodb+srv://prasad:root123@cluster0.sjsm3pn.mongodb.net/'

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({origin: '*'}));


app.use('/api', productRoute);

// MongoDB connection
mongoose.connect(mongodbUrl)

.then(() => {
  console.log('MongoDB connected successfully');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

if (mongodbUrl){
  console.log('Connected to MongoDB');
}


app.listen(8000, () => {
  console.log('Server is running on port http://localhost:8000');
});

