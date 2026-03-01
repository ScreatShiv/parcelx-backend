const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function redefineSPAll() {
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

    const sqlPath = path.join(__dirname, '../database/DDL/users/sp_get_all_users.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    // Drop first just in case signature changed
    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_all_users()');
    await client.query(sql);
    console.log('Successfully redefined sp_get_all_users');

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

redefineSPAll();
