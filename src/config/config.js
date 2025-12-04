import dotenv from 'dotenv';

dotenv.config();

const config = {
    port: process.env.PORT || 3000,
    mongodb: {
        uri: process.env.MONGO_URI || 'mongodb://tamara:Lando2106.com/localhost:27017/java61?authSource=admin',
    db: {
            dbName: process.env.DB_NAME || 'java61',
    }
    }
}
export default config;
