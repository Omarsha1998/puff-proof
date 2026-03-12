const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve APK download
app.get('/download', (req, res) => {
  const apkPath = path.join(__dirname, 'public', 'puff-proof.apk');
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Disposition', 'attachment; filename="puff-proof.apk"');
  res.download(apkPath);
});

// Landing page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Download App</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Segoe UI', sans-serif;
            background: #0f172a;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
          }
          .card {
            background: #1e293b;
            border-radius: 20px;
            padding: 40px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 25px 50px rgba(0,0,0,0.4);
          }
          h1 { font-size: 1.8rem; margin-bottom: 8px; }
          p { color: #94a3b8; margin-bottom: 30px; }
          .btn {
            display: inline-block;
            background: #6366f1;
            color: white;
            padding: 14px 32px;
            border-radius: 12px;
            text-decoration: none;
            font-size: 1.1rem;
            font-weight: 600;
            transition: background 0.2s;
          }
          .btn:hover { background: #4f46e5; }
          .version {
            margin-top: 20px;
            font-size: 0.8rem;
            color: #475569;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>📱 Download App</h1>
          <p>Click the button below to download the latest version</p>
          <a href="/download" class="btn">⬇️ Download APK</a>
          <div class="version">Android 6.0+ required • Allow unknown sources</div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});