const { Client } = require('pg');
require('dotenv').config();

async function checkSP() {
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

    const res = await client.query('SELECT * FROM lg_masters.sp_get_user_by_id(7)');
    if (res.rows.length > 0) {
        const user = res.rows[0];
        console.log('Keys:', Object.keys(user));
        console.log('User found via SP:', user.id);
        console.log('Access Token from SP:', user.accessToken ? 'Present' : 'MISSING/NULL');
        if (user.accessToken) {
             console.log('Token length:', user.accessToken.length);
        }
    } else {
        console.log('User not found via SP');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

checkSP();
