// Middleware custom untuk mencatat request di console
const requestLogger = (req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
};

module.exports = requestLogger;