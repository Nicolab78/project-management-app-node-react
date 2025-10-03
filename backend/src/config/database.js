const { Pool } = require('pg');
require('dotenv').config();

console.log('🔍 Variables d\'environnement chargées:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_PORT:', process.env.DB_PORT);

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres', 
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'postgres',
  port: process.env.DB_PORT || 5432,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Erreur de connexion PostgreSQL:', err.message);
    console.error('Détails:', err);
  } else {
    console.log('✅ Connexion PostgreSQL réussie !');
    release();
  }
});

module.exports = pool;