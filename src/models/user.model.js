const db = require('../config/db');

/**
 * Insert a new user into database
 */
const createUser = async (userData) => {
  const { name, email, age } = userData;

  const sql = `
    INSERT INTO users (name, email, age)
    VALUES (?, ?, ?)
  `;

  const [result] = await db.execute(sql, [name, email, age]);

  return result;
};

/**
 * GET all users
 */
const getAllUsers = async () => {
    const sql = 'SELECT * FROM users';
    const [rows] = await db.execute(sql);
    return rows;
}

/**
 * Get user by ID
 */
const getUserById = async (id) => {
  const sql = `SELECT * FROM users WHERE id = ?`;
  const [rows] = await db.execute(sql, [id]);
  return rows[0]; // undefined if not found
};

/**
 * Update user by ID
 */
const updateUserById = async (id, userData) => {
  const { name, email, age } = userData;

  const sql = `
    UPDATE users
    SET name = ?, email = ?, age = ?
    WHERE id = ?
  `;

  const [result] = await db.execute(sql, [name, email, age, id]);

  return result;
};


/**
 * Delete user by ID
 */
const deleteUserById = async (id) => {
  const sql = `DELETE FROM users WHERE id = ?`;
  const [result] = await db.execute(sql, [id]);
  return result;
};


module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById
};