const { Client } = require('pg');
require('dotenv').config();

async function listUsers() {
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

    const res = await client.query('SELECT * FROM lg_masters.lg_users');
    console.log('Total users:', res.rows.length);
    res.rows.forEach(user => {
      console.log(`ID: ${user.id}, Email: ${user.email}, Token: ${user.accessToken ? 'Present' : 'Missing'}`);
    });

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

listUsers();
