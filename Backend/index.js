const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",  // React dev server
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

const dbConnect = require('./config/db');
dbConnect();

const transactionRoute = require('./routes/transaction');
app.use('/api/v1', transactionRoute);

app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`);
})

