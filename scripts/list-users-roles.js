const { Client } = require('pg');
require('dotenv').config();

async function listUsersAndRoles() {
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

    const query = `
      SELECT u.id, u.email, r.name as "roleName"
      FROM lg_masters.lg_users u
      LEFT JOIN lg_masters.lg_roles r ON u."roleId" = r.id
      ORDER BY u.id
    `;
    
    const res = await client.query(query);
    console.log('Available Users for Testing:');
    if (res.rows.length === 0) {
      console.log('No users found.');
    } else {
      res.rows.forEach(user => {
        console.log(`ID: ${user.id}, Email: ${user.email}, Role: ${user.roleName || 'None'}`);
      });
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

listUsersAndRoles();
