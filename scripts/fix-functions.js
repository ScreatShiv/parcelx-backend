const { Client } = require('pg');
require('dotenv').config();

async function fixFunctions() {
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

    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_all_users()');
    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_user_by_id(INTEGER)');
    console.log('Dropped old functions');

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

fixFunctions();
