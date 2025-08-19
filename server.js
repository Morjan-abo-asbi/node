import express from 'express';
import dotenv from 'dotenv';
import contactRouter from './services/contact.routes.js'; 
import userRouter from './services/user.routes.js';
import cors from 'cors';

dotenv.config();
const server = express();
const PORT = process.env.PORT || 5500;

server.use(cors()); 
server.use(express.json({ limit: '50mb' }));
server.use(express.urlencoded({ extended: true }));



server.use('/api/contact2', contactRouter); 
server.use('/api/users', userRouter);

server.get('/', (req, res) => {
  res.send('Backend is running!');
});


server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://192.168.252.56:${PORT}`);
});

