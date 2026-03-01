const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function syncDDL() {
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

    // Ensure schema exists
    await client.query('CREATE SCHEMA IF NOT EXISTS lg_masters');
    console.log("Schema 'lg_masters' ensured");

    const ddlDir = path.join(__dirname, '../database/DDL');
    const dirs = ['roles', 'users'];

    for (const dir of dirs) {
      const dirPath = path.join(ddlDir, dir);
      if (fs.existsSync(dirPath)) {
        const files = fs.readdirSync(dirPath).filter(file => file.endsWith('.sql'));
        for (const file of files) {
          const filePath = path.join(dirPath, file);
          const sql = fs.readFileSync(filePath, 'utf8');
          console.log(`Executing ${dir}/${file}...`);
          try {
            await client.query(sql);
            console.log(`Successfully executed ${dir}/${file}`);
          } catch (err) {
            console.error(`Error executing ${dir}/${file}:`, err.message);
          }
        }
      }
    }
  } catch (err) {
    console.error('Error connecting to database:', err);
  } finally {
    await client.end();
  }
}

syncDDL();
