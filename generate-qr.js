// npm install qrcode-terminal first
const qrcode = require('qrcode-terminal');

const YOUR_RENDER_URL = 'https://your-app-name.onrender.com/download';

console.log('\n📱 Scan to download APK:\n');
qrcode.generate(YOUR_RENDER_URL, { small: true });
console.log(`\n🔗 URL: ${YOUR_RENDER_URL}\n`);