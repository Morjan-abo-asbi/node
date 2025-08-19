import express from 'express';
import { sql, poolConnect, pool } from '../db.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Contact2 API is working!');
});

router.post('/', async (req, res) => {
  console.log(' POST /api/contact2 HIT');
  console.log('Received body:', req.body); 

  try {
    await poolConnect;

    const { name, email, message } = req.body;
    const request = pool.request(); 

    await request
      .input('secondName', sql.NVarChar, name)
      .input('secondEmail', sql.NVarChar, email)
      .input('secondMessage', sql.NVarChar, message)
      .query(`
        INSERT INTO SecondUsers (SecondName, SecondEmail, SecondMessage)
        VALUES (@secondName, @secondEmail, @secondMessage)
      `);

    res.status(201).json({ message: ' saved' });
  } catch (error) {
    console.error('error:', error);
    res.status(500).json({ error: ' failed ' });
  }
});

export default router;