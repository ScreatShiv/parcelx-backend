const { Client } = require('pg');
require('dotenv').config();

async function checkToken() {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres',
    database: process.env.DB_NAME || 'loogistic_dev',
  });

  try {
    await client.connect();
    console.log('Connected to database');

    const res = await client.query('SELECT "accessToken" FROM lg_masters.lg_users WHERE id = 7');
    const dbToken = res.rows[0].accessToken;
    
    const userProvidedToken = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImpvaG4uZG9lQGV4YW1wbGUuY29tIiwic3ViIjo3LCJpYXQiOjE3NzI0ODU3OTEsImV4cCI6MTc3MjU3MjE5MX0.eiRlDIXjqpksLLo71borosd33mCQcQY_GpHXMdPqGt071OW-CN8dRy1FIhhylbR4DIIo3TuKqwYmTqgt5Jlz9XqBcVIl28xNd_THj19NwMs9zZEZN3aYBmK69b997O6-DsHynneW51EvgUk09EFlcLxzNGZD5oc2qJB8sCr2DwAm3K3FqyKjHqQi5CYdOuoyifT8zTsI0Muu7KhwW5Q7kMLSoPKZ485s5SGKMhxkaLSX-NIzBThFkx8g70-3mR9_op8NOyiYVWXat7eZ5U_kkElEjZA68TPEX5E7B1smryE1Uz6ZMNKUEpmoaPQt5tnE3njiBq3NKKRQFqihtyjgsQ";

    console.log('DB Token Length:  ', dbToken.length);
    console.log('User Token Length:', userProvidedToken.length);
    
    if (dbToken.length !== userProvidedToken.length) {
        console.log('MISMATCH: Lengths differ!');
    }

    if (!dbToken) {
        console.log('MISMATCH: DB Token is NULL (User might be logged out)');
    } else if (dbToken !== userProvidedToken) {
        console.log('MISMATCH: The tokens do not match.');
    } else {
        console.log('MATCH: The tokens match.');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

checkToken();
