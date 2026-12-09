// PM2 sozlamasi: production muhitida API ni xizmat sifatida yuritish
const { execSync } = require('child_process');
const versiya = execSync('git rev-parse --short HEAD 2>/dev/null || echo dev').toString().trim();

module.exports = {
  apps: [{
    name: 'universitet-api',
    script: 'server/app.js',
    instances: 1,
    autorestart: true,
    max_restarts: 10,
    out_file: 'logs/out.log',
    error_file: 'logs/error.log',
    env: { NODE_ENV: 'development', PORT: 4100 },
    env_production: { NODE_ENV: 'production', PORT: 4100, VERSIYA: versiya },
  }],
};
