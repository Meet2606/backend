import dotenv from 'dotenv';

console.log('process.env.NODE_ENV', process.env.NODE_ENV)
const environment = process.env.NODE_ENV || "development"
console.log('environment: ', environment);
if(!environment){
    throw new Error("Please select value environment");
}
dotenv.config({path: `.env.${environment}`});

const GLOBALS = {
    APP_NAME: process.env.APP_NAME,
    API_KEY: process.env.API_KEY,
    BASE_URL: process.env.BASE_URL,
    PORT_BASE_URL: process.env.PORT_BASE_URL,
    BASE_URL_WITHOUT_API: process.env.BASE_URL_WITHOUT_API,
    LOGO: '',
    PORT: process.env.PORT,
    // DB_URL: process.env.DB_URL,
    DATABASE_HOST: process.env.DATABASE_HOST,
    DATABASE_USER: process.env.DATABASE_USER,
    DATABASE_PASSWORD: process.env.DATABASE_PASSWORD,
    DATABASE_NAME: process.env.DATABASE_NAME
};
export default GLOBALS;
