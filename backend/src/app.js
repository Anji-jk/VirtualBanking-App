import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errorMiddleware } from './middleware/error.middleware.js';
import routes from './routes/index.js';

const app =express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
  });

app.get('/health', (req,res)=>{
    res.json({status: "OK",message: "API is running"})
});

app.use('/api',routes);

app.use(errorMiddleware);


export default app;