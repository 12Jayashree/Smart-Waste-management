
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authorization = req.get('authorization') || '';
  const match = /^Bearer\s+([^\s]+)$/i.exec(authorization);
  if (!match) return res.status(401).json({ message: 'Not authorized. Please login.' });

  try {
    const decoded = jwt.verify(match[1], process.env.JWT_SECRET);
    if (!decoded.id || !['User', 'Admin'].includes(decoded.role)) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    req.user = { id: decoded.id, role: decoded.role };
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    return next(error);
  }
};

module.exports = protect;
