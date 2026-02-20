/* eslint-disable no-unused-vars, no-console */
const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  const proxyConfig = {
    target: process.env.PROXY_TARGET || "http://127.0.0.1:8000",
    changeOrigin: true,
    secure: false,
    pathRewrite: {
      "^/api": "/api", // Normalize path if needed
    },
    onProxyReq: (proxyReq, req, res) => {
      console.log("Proxy Request:");
      console.log("Method:", req.method);
      console.log("Path:", req.path);

      // Optional: Log and modify headers if necessary
      proxyReq.setHeader("X-Special-Proxy-Header", "custom-value");
    },
    onError: (err, req, res) => {
      console.error("Comprehensive Proxy Error:", {
        message: err.message,
        stack: err.stack,
        code: err.code,
        syscall: err.syscall,
      });
    },
    logLevel: "debug", // Extremely verbose logging
  };

  // Apply proxy for multiple paths
  ["/api", "/media"].forEach((path) => {
    app.use(path, createProxyMiddleware(proxyConfig));
  });
};
