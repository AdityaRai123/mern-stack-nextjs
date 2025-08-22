import express from 'express';
import cors from 'cors';
import authRouter from './routes/authRoutes.js';
import jwt from 'jsonwebtoken';
let key = '4736662'; // This should be stored securely, not hardcoded in production

const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRouter);

let a = jwt.sign({ email: 'aditya@gmail.com', id: 3874873 }, '4736662', {
    algorithm: 'HS256',
    expiresIn: '3h',
});

return a

console.log(a);

app.listen(3000, () => {
    console.log('server is running');
});