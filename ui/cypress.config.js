const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        ensureDirExists(dirPath) {
          if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
          }
          return null;
        },
        logToFile({ message, logFile }) {
          const logDir = path.dirname(logFile);
          if (!fs.existsSync(logDir)) {
            fs.mkdirSync(logDir, { recursive: true });
          }
          fs.appendFileSync(logFile, `${new Date().toISOString()} - ${message}\n`);
          return null;
        }
      });
      return config;
    },
  },
});
