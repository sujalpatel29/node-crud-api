const UserModel = require('../models/user.model');

/**
 * CREATE user
 */
const createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Basic validation
    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required'
      });
    }

    const result = await UserModel.createUser({ name, email, age });

    res.status(201).json({
      message: 'User created successfully',
      userId: result.insertId
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating user',
      error: error.message
    });
  }
};

/**
 * GET all users
 */

const getAllUsers = async (req,res) => {
    try {
        const users = await UserModel.getAllUsers();

        res.status(200).json({
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({
        message: 'Error fetching users',
        error: error.message
        });
    }
};

/**
 * GET user by ID
 */
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await UserModel.getUserById(id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching user',
      error: error.message
    });
  }
};

/**
 * UPDATE user
 */
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required'
      });
    }

    const result = await UserModel.updateUserById(id, {
      name,
      email,
      age
    });

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.status(200).json({
      message: 'User updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating user',
      error: error.message
    });
  }
};

/**
 * DELETE user
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await UserModel.deleteUserById(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.status(200).json({
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting user',
      error: error.message
    });
  }
};


module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};
