const jwt = require("jsonwebtoken");
const User = require("../models/User"); // ✅ add this

module.exports = async function (req, res, next) {
  let token = req.header("Authorization");

  // Check token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  // Remove "Bearer " if present
  if (token.startsWith("Bearer ")) {
    token = token.split(" ")[1];
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get full user from DB
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 🔥 IMPORTANT: block inactive users
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is disabled",
      });
    }

    req.user = user; // store full user
    next();

  } catch (err) {
    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};