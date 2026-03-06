// impoting mongoose
// import mongoose from 'mongoose';
import mysql from 'mysql2';
import GLOBALS from './constants.js';

// connecting with database
// mongoose.connect(GLOBALS.DB_URL);

// // connection done
// const db = mongoose.connection;
// db.on('error', console.error.bind(console, 'MongoDB connection error:'));
// db.once('open', () => {
//     console.log('Database Connected Successfully');
// });

// connect database with createpool method

var configuration = {
    host: GLOBALS.DATABASE_HOST,
    user: GLOBALS.DATABASE_USER,
    password: GLOBALS.DATABASE_PASSWORD,
    database : GLOBALS.DATABASE_NAME,
    dateStrings : 'date'
};

var con = mysql.createPool(configuration);

con.getConnection((err, connection) => {
  if (err) {
    console.log("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ Database Connected Successfully");
    connection.release();
  }
});

export default con;