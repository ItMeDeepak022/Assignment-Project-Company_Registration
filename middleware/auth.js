const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.SECRET_KEY;

const authMiddleware = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).send({
        status: false,
        message: "Token is required",
      });
    }

    // Expected: Bearer TOKEN
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).send({
        status: false,
        message: "Invalid token format",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, SECRET_KEY);

    // Store decoded user data in request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).send({
      status: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = {authMiddleware}