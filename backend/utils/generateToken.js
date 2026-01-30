const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  const token = jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production',
    {
      expiresIn: process.env.JWT_EXPIRE || '7d',
    }
  );

  return token;
};

module.exports = generateToken;
