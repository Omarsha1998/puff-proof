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
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Puff Proof — Quit Smoking App</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }

          html, body {
            height: 100%;
            width: 100%;
          }

          body {
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #0f172a 0%, #1a1040 50%, #0f172a 100%);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
          }

          .wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            min-height: 100vh;
          }

          .card {
            background: rgba(30, 41, 59, 0.9);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(99, 102, 241, 0.2);
            border-radius: 28px;
            padding: 48px 36px;
            text-align: center;
            max-width: 420px;
            width: 100%;
            box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.1);
          }

          .icon {
            font-size: 4rem;
            margin-bottom: 16px;
            display: block;
            animation: float 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          .badge {
            display: inline-block;
            background: rgba(99, 102, 241, 0.15);
            border: 1px solid rgba(99, 102, 241, 0.4);
            color: #a5b4fc;
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            padding: 6px 14px;
            border-radius: 999px;
            margin-bottom: 20px;
          }

          h1 {
            font-size: 2rem;
            font-weight: 800;
            line-height: 1.2;
            margin-bottom: 12px;
            background: linear-gradient(135deg, #ffffff, #a5b4fc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .tagline {
            color: #94a3b8;
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 32px;
          }

          .tagline span {
            color: #a5b4fc;
            font-weight: 600;
          }

          .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            padding: 16px 32px;
            border-radius: 14px;
            text-decoration: none;
            font-size: 1.05rem;
            font-weight: 700;
            transition: all 0.3s ease;
            box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
            margin-bottom: 16px;
          }

          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 35px rgba(99, 102, 241, 0.6);
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
          }

          .btn:active {
            transform: translateY(0px);
          }

          .btn-icon {
            font-size: 1.3rem;
          }

          .divider {
            height: 1px;
            background: rgba(99, 102, 241, 0.15);
            margin: 20px 0;
          }

          .features {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-bottom: 20px;
          }

          .feature {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
          }

          .feature-icon {
            font-size: 1.3rem;
          }

          .feature-text {
            font-size: 0.7rem;
            color: #64748b;
            font-weight: 500;
          }

          .footer {
            font-size: 0.75rem;
            color: #475569;
            line-height: 1.6;
          }

          .footer a {
            color: #6366f1;
            text-decoration: none;
          }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <div class="card">
            <span class="icon">🚭</span>
            <div class="badge">Free Download</div>
            <h1>Puff Proof</h1>
            <p class="tagline">
              Download the app and start your
              <span>Quit Smoking Era.</span><br/>
              Track progress, beat cravings, reclaim your life.
            </p>

            <a href="/download" class="btn">
              <span class="btn-icon">⬇️</span>
              Download for Android
            </a>

            <div class="features">
              <div class="feature">
                <span class="feature-icon">📊</span>
                <span class="feature-text">Track Progress</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🔔</span>
                <span class="feature-text">Craving Alerts</span>
              </div>
              <div class="feature">
                <span class="feature-icon">💰</span>
                <span class="feature-text">Money Saved</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🏆</span>
                <span class="feature-text">Milestones</span>
              </div>
            </div>

            <div class="divider"></div>

            <div class="footer">
              Android 6.0+ required &nbsp;•&nbsp; Enable "Install Unknown Sources"<br/>
              <span style="color: #334155;">Version 1.0.0 &nbsp;•&nbsp; Free Forever</span>
            </div>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});