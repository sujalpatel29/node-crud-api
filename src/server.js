require('dotenv').config(); // Load env variables first

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const db = require('./config/db');

(async () => {
  try {
    const [rows] = await db.query('SELECT 1');
    console.log('MySQL connected');
  } catch (error) {
    console.error('MySQL connection failed:', error.message);
  }
})();