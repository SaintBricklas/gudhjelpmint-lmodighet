const jwt = require('jsonwebtoken');

const SECRET_KEY = 'super_secret_key';

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ error: 'Access token is missing' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid access token' });
  }
};

const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.rolle)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    return next();
  };
};

module.exports = {
  authenticateToken,
  authorizeRole,
};
