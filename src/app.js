const express = require('express');
const app = express();
const userRoutes = require('./routes/user.routes');


// Middleware to parse JSON request body
app.use(express.json());

// Register routes
app.use('/api', userRoutes);

// Test route (health check)
app.get('/', (req,res) => {
    res.send('API is running');
});

module.exports = app;