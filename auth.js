const jwt = require("jsonwebtoken");

function authenticateSocket(socket, next) {
  const token = socket.handshake.auth?.token;

  console.log("Handshake Token:", token);

  if (!token) {
    console.log("No token received");
    return next(new Error("Authentication required"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = decoded;
    console.log("Authenticated:", decoded.username);
    next();
  } catch (err) {
    console.log("JWT Error:", err.message);
    next(new Error("Invalid token"));
  }
}

module.exports = authenticateSocket;