import express from 'express';//import express module
import mongoose  from 'mongoose';//import mongoose
import dotenv from 'dotenv';//import dotenv to manage environment variables
import routes from './routes/prodectRoutes.js';//import routes
import cors from 'cors';
import bodyParser from 'body-parser';//import body-parser to parse incoming request bodies

dotenv.config();//configure dotenv to load variables from .env file

const mongodburl = process.env.mongodburl;//get MongoDB URL from environment variables
const PORT = process.env.PORT;//get port from environment variables
console.log(mongodburl)
const app = express();//create express app

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ bodyParser: true }));
app.use(cors({origin: '*'}));
app.use('/api', routes);

// MongoDB connection
mongoose.connect(mongodburl)

//.then is used to handle successful connection
.then(() => {
    console.log("MongoDB connected successfully");
})
//.catch is used to handle connection errors
.catch((err) => {
    console.error("MongoDB connection error:", err);
});

//sending a simple response to browser using path /salman
app.get("/salman", (req, res) => {
    res.send("Hello, I'm Salman!");
});

// Start the server or listen on a specific port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:5000`);//run on port 5000
});