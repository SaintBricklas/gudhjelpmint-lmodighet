const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../data/db');

const SECRET_KEY = 'super_secret_key';

const register = async (req, res) => {
  try {
    const { Brukernavn, Passord, rolle } = req.body;

    if (!Brukernavn || !Passord) {
      return res.status(400).json({ error: 'Brukernavn and Passord are required' });
    }

    const hashedPassword = await bcrypt.hash(Passord, 10);
    const userRole = rolle || 'user';

    const [result] = await pool.query(
      'INSERT INTO brukere (Brukernavn, Passord, rolle) VALUES (?, ?, ?)',
      [Brukernavn, hashedPassword, userRole]
    );

    return res.status(201).json({ message: 'User registered successfully', id: result.insertId });
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const { Brukernavn, Passord } = req.body;

    if (!Brukernavn || !Passord) {
      return res.status(400).json({ error: 'Brukernavn and Passord are required' });
    }

    const [rows] = await pool.query('SELECT * FROM brukere WHERE Brukernavn = ?', [Brukernavn]);

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(Passord, user.Passord);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign(
      { username: user.Brukernavn, rolle: user.rolle, id: user.BrukerID },
      SECRET_KEY
    );

    return res.json({ token });
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  register,
  login,
};
