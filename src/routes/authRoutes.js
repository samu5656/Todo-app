import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import prisma from '../prismaClient.js';
//import db from '../db.js';


dotenv.config(".env");

const authRouter = express.Router();

//register a new user endpoint /auth/register
authRouter.post('/register', async (req, res) => {
    //save the username and an irreversible encrypted password and save it
    //get json body(ip from user)
    const { username, password } = req.body;

    //encrypt the password=>(pw,salt(word/string/number));
    const hashedPassword = bcrypt.hashSync(password, 8)

    //save the new user and password to db
    try {
        // const insertUser =db.prepare(`INSERT INTO users (username,password) VALUES (?,?)`)
        // const result  = insertUser.run(username,hashedPassword);
        const user = await prisma.user.create({
            data: {
                username,
                password: hashedPassword
            }
        })

        //create a default todo for a user.
        const defaultTodo = "Hello :) Add your first todo!"
        // const insertTodo = db.prepare(`INSERT INTO todos (user_id,task) VALUES(?,?)`)
        // insertTodo.run(result.lastInsertRowid,defaultTodo)
        await prisma.todo.create({
            data: {
                task: defaultTodo,
                userId: user.id
            }
        })

        //create a token
        // const token = jwt.sign({id: result.lastInsertRowid},process.env.JWT_SECRET,{expiresIn: '24h'})
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' })
        res.json({ token });
    } catch (err) {
        console.log(err.message);
        res.sendStatus(503);
    }
})

authRouter.post('/login', async (req, res) => {
    //we get their email and we look up the password associated with that email
    //  in the database but we get it back and see its encrypted , which means 
    // that we cannot compare it to the one user just entered while trying to 
    // login so what we can do is again one way encrypt the passwors the user 
    // just entered

    const { username, password } = req.body;

    try {
        // const getUser = db.prepare(`SELECT * FROM users WHERE username = ?  `)
        // const user = getUser.get(username)
        const user = await prisma.user.findUnique({
            where: {
                username: username
            }
        })

        //usernotfound
        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }

        //incorrect pass
        const passwordIsValid = bcrypt.compareSync(password, user.password)
        if (!passwordIsValid) { return res.status(401).send({ message: "Password incorrect" }) }
        console.log(user);
        //then we have a successfull auth
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.json({ token });
    } catch (err) {
        console.log(err);
        res.sendStatus(503);
    }
})

export default authRouter;