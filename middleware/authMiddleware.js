const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json(
        {
         message: "No token provided"
     });
  }

  try {
    // Remove "Bearer " from token
    const actualToken = token.split(" ")[1];

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

    req.user = decoded;  // contains id & role

    console.log(`Authenticated user: ${req.user.id} with role: ${req.user.role}`);

    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }

};

module.exports = authMiddleware;