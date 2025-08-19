import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,               //  somee sql server 
    trustServerCertificate: true //false for local
  }
};

const pool = new sql.ConnectionPool(config);
const poolConnect = pool.connect();

if (process.env.NODE_ENV !== 'production') {
  poolConnect
    .then(() => console.log(' Connected to SQL Server'))
    .catch((err) => console.error(' SQL connection error:', err));
}

export { sql, poolConnect, pool };
