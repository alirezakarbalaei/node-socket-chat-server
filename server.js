const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');
const cors = require('cors');

dotenv.config();
connectDB();
const app = express();
app.use(cors({
  origin: ['http://localhost:3000']
}))
app.use(express.json()) // to accept json data

app.use('/api/user',userRoutes);


app.use(notFound)
app.use(errorHandler)


const PORT = process.env.PORT || 5000

 app.listen(5000, () => console.log(`server started om port ${PORT}`));