import express from 'express';
import mongoose from 'mongoose';
import config from './config/config.js';
import postRoutes from "./routes/post.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import userAccountRoutes from "./routes/userAccount.routes.js";
import authentication from "./middlewares/authentication.middleware.js";
import {createAdmin} from "./config/initAdmin.js";

const app = express();

app.use(express.json());
app.use(authentication);

app.use('/forum', postRoutes);
app.use('/account', userAccountRoutes);
app.use(errorHandler);

const connectDB = async () => {
    try{
        await mongoose.connect(config.mongodb.uri, config.mongodb.db);
        await createAdmin();
        console.log('MongoDB connected successfully')
    }catch(e){
        console.log('MongoDB connection error:', e);
    }
}

const startServer = async () => {
    await connectDB()
    app.listen(config.port, () => console.log(`Server started on port ${config.port}. Press CTRL+C to stop`));
}

startServer();