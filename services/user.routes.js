import express from 'express';
import { sql, poolConnect, pool } from '../db.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Users API is working!');
});

router.post('/', async (req, res) => {
  console.log(' Received sign-up request:', req.body);

  const { phoneNumber, firstName, lastName, birthDate } = req.body;



  try {
    await poolConnect; 

    await pool.request()
      .input('phoneNumber', sql.VarChar, phoneNumber)
      .input('firstName', sql.VarChar, firstName)
      .input('lastName', sql.VarChar, lastName)
      .input('birthDate', sql.Date, birthDate) 
      .query(`
        INSERT INTO Users (PhoneNumber, FirstName, LastName, BirthDate)
        VALUES (@phoneNumber, @firstName, @lastName, @birthDate)
      `);

    console.log('User inserted into DB');
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
