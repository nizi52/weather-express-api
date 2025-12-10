const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  
  req.requestId = Date.now() + Math.random().toString(36).substr(2, 9);
  
  const originalSend = res.send;
  res.send = function(data) {
    console.log(`[${timestamp}] Запрос ${req.requestId} - Статус: ${res.statusCode}`);
    originalSend.apply(res, arguments);
  };
  
  next();
};

module.exports = logger;