import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import authRoute1 from './modules/v1/auth/route/authRoute.js';
import GLOBALS from './app-config/constants.js';
import middleware from './middleware/headerValidator.js';

const app = express();
app.use(cors());

app.use(
    bodyParser.urlencoded({
        extended: false,
    })
);
app.use(bodyParser.json());

app.use(bodyParser.text());

app.use(cookieParser());

app.use(express.text());
app.use(express.urlencoded({extended: false}));

app.use(express.text());
app.use(express.urlencoded({extended: false}));


//  ====================================== end  ======================================

//  ====================================== version 1 routes  ======================================

// Set Header for language using middleware
app.use(middleware.extractHeaderLanguage);

// Validate apikey using middleware
app.use(middleware.validateHeaderApiKey);

// Validate token of user using middleware
app.use(middleware.validateHeaderToken);

app.use('/api/v1/auth/', authRoute1);

//  ====================================== end  ======================================

// Listen to port for Training app
try {
    app.listen(GLOBALS.PORT);
    console.log('Local >>>>>>> Connected to App On PORT : ', GLOBALS.PORT);
} catch (err) {
    console.log(err);
    console.log('Failed to connect');
}
