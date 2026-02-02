const express = require('express');
const app = express();
require('dotenv').config(); // Ensure env vars are loaded early

// Import Routes & Middleware
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const authorization = require('./middleware/authorization'); // The Guard

app.use(express.json());

// PUBLIC ROUTES (Anyone can access)
app.use('/auth', authRoutes); // login & register

// PROTECTED ROUTES (Must have token)
// We add "authorization" as a second argument here. 
// It runs BEFORE the user routes.
app.use('/api/users', authorization, userRoutes); 

app.listen(3000, () => {
  console.log('Server running on port 3000');
});