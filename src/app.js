import express from 'express';
import connectDB from './db/connectdb.js';
import webRoutes from './routes/web_routes.js';
import {fileURLToPath} from 'url'
import { dirname, join } from 'path';
import cookieParser from 'cookie-parser';
import session from 'express-session';

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express();
const port = process.env.PORT || '3000';
const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://localhost:27017';

///// Database connection
connectDB(DATABASE_URL);

///// Set template engine
app.set('view engine', 'ejs');

///// Middleware to parse body
app.use(express.urlencoded({ extended: true }));

app.use(express.json()); // optional for JSON data
app.use(cookieParser())

app.use(session({
    secret : "binod31@phulera",
    resave : false,
    saveUninitialized : false,
    cookie :{
        maxAge : 24 * 60 * 60 * 1000,
        httpOnly : true
    }
}))
app.use('/uploads', express.static(join(__dirname,'statics','uploads')))

///// Load Routes
app.use('/', webRoutes);

app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`);
});
