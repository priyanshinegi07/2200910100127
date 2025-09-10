function log(stack, level, packageName, message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${stack.toUpperCase()}] [${level.toUpperCase()}] [${packageName}] - ${message}`;
  console.log(logMessage);

}
function requestLogger(req, res, next) {
  log('request', 'info', 'url-shortener', `Incoming request: ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = { log, requestLogger };