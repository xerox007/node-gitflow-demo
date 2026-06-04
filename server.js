const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'local-dev';
const ENV_COLOR = process.env.ENV_COLOR || '#7f8c8d'; // Default slate gray
const DB_HOST = process.env.DB_HOST || 'localhost-sandbox-db';
const API_ENDPOINT = process.env.API_ENDPOINT || 'http://localhost/api';
const ENABLE_FEATURES = process.env.ENABLE_FEATURES || 'false';
const SERVER = process.env.SERVER || 'dev';

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${NODE_ENV.toUpperCase()} Environment</title>
      </head>
      <body style="background-color: ${ENV_COLOR}; font-family: sans-serif; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0;">
        <div style="background: rgba(0,0,0,0.4); padding: 40px; border-radius: 12px; text-align: center; width: 400px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
          <h1 style="margin: 0 0 10px 0;">${NODE_ENV.toUpperCase()}</h1>
          <p style="font-size: 14px; opacity: 0.8;">Visual Environment Identifier</p>
          <hr style="border: 0; height: 1px; background: rgba(255,255,255,0.2); margin: 20px 0;">
          <div style="text-align: left; line-height: 2;">
            <p><strong>Server:</strong> <code>${SERVER}</code></p> 
            <p><strong>Database:</strong> <code>${DB_HOST}</code></p>
            <p><strong>API Core:</strong> <code>${API_ENDPOINT}</code></p>
            <p><strong>Beta Features:</strong> ${ENABLE_FEATURES === 'true' ? '✅ Active' : '❌ Inactive'}</p>
            <p><strong>Hex Variable:</strong> <span style="background: #fff; color: ${ENV_COLOR}; padding: 2px 6px; border-radius: 4px; font-weight: bold;">${ENV_COLOR}</span></p>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Application running locally on port ${PORT}`));
