const pool = require('../db');

// Get all users
const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Create user (WITH VALIDATION)
const createUser = async (req, res) => {
  try {
    const { name, level } = req.body;

    // --- VALIDATION LAYER ---
    if (!name || typeof name !== 'string') {
        return res.status(400).json({ error: "Name is required and must be text." });
    }
    if (!level || typeof level !== 'number') {
        return res.status(400).json({ error: "Level is required and must be a number." });
    }
    // ------------------------

    const result = await pool.query(
      'INSERT INTO users (name, level) VALUES ($1, $2) RETURNING *',
      [name, level]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, level } = req.body;
    
    // Quick validation
    if (!name && !level) return res.status(400).json({ error: "Provide name or level" });

    const result = await pool.query(
      'UPDATE users SET name = $1, level = $2 WHERE id = $3 RETURNING *',
      [name, level, id]
    );

    if (result.rowCount === 0) return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
    
    if (result.rowCount === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };