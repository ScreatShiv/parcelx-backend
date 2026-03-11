const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function syncRoleName() {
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

    const files = [
      '../database/DDL/users/sp_get_user_by_id.sql',
      '../database/DDL/users/sp_get_user_by_email.sql',
      '../database/DDL/users/sp_get_all_users.sql'
    ];

    // Drop functions first
    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_user_by_id(INTEGER)');
    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_user_by_email(VARCHAR)');
    await client.query('DROP FUNCTION IF EXISTS lg_masters.sp_get_all_users()');
    console.log('Dropped old functions');

    for (const file of files) {
      const sqlPath = path.join(__dirname, file);
      const sql = fs.readFileSync(sqlPath, 'utf8');
      await client.query(sql);
      console.log(`Executed ${file}`);
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

syncRoleName();
