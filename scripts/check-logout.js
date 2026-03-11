const { Client } = require('pg');
require('dotenv').config();

async function checkLogout() {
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

    // 1. Manually set a token for user 7
    console.log('Setting dummy token...');
    await client.query('CALL lg_masters.sp_update_access_token(7, $1)', ['dummy-token']);
    
    // Check it
    let res = await client.query('SELECT "accessToken" FROM lg_masters.lg_users WHERE id = 7');
    console.log('Token after set:', res.rows[0].accessToken);

    // 2. Simulate logout (set to null)
    console.log('Simulating logout (setting null)...');
    await client.query('CALL lg_masters.sp_update_access_token(7, $1)', [null]);

    // Check it
    res = await client.query('SELECT "accessToken" FROM lg_masters.lg_users WHERE id = 7');
    console.log('Token after logout:', res.rows[0].accessToken);

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

checkLogout();
