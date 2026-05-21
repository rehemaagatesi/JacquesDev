import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose'
import dotenv from 'dotenv';
import route from './Routes/subjectRoute.js';
import router from './Routes/teacherRoute.js';
import routers from './Routes/classRoute.js';
import Route from './Routes/userRoute.js'
import reportRoute from './Routes/reportRoute.js';



dotenv.config();
const app = express();
     app.use(cors());
     app.use(express.json());

const PORT = process.env.PORT;
const MONGO = process.env.MONGO_URL;

app.use('/api' , route)
app.use('/api' , router)
app.use('/api' , routers)
app.use('/api' , reportRoute)
app.use('/auth', Route)
mongoose.connect(MONGO)
.then(()=>{
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=>{
        console.log("Server is Running!", PORT);
    })
})
.catch((err)=>{
    console.log(err);
}
);