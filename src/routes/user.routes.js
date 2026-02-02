const express = require('express');
const router = express.Router();

const UserController = require('../controllers/user.controller');

// POST /users
router.post('/users', UserController.createUser);

// READ
router.get('/users', UserController.getAllUsers);
router.get('/users/:id', UserController.getUserById);

router.put('/users/:id', UserController.updateUser);// UPDATE
// DELETE
router.delete('/users/:id', UserController.deleteUser);


module.exports = router;