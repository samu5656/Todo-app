import express from 'express';
import dotenv from 'dotenv';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';
import authMiddleware from './middleware/authMiddleware.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

//*
//ISOLATE DIRECTORY
//Get the file path from the URL of the current module
//NNavigate to that particular directory
const __filename = fileURLToPath(import.meta.url)
//Get the directory name from the file path
const __dirname = dirname(__filename);
//*


//MIDDLEWARES
app.use(express.json())
//Serves the HTML file from the /public directory 
//Tells express to serve all files from the public directory as static assets/file.
//Any requests for the css files will be resolved to the public directory

//tell our code where to find public directory
app.use(express.static(path.join(__dirname,'../public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

//Routes- these are the whole routes not the one we exported from there.
//In endpoint /auth/register or /auth/login , /auth is defined here all the subdomains(register,login)
// and functionalities are defined in the routes folder.
app.use('/auth',authRoutes);
app.use('/todos',authMiddleware ,todoRoutes);
app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`)
})