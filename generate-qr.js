// npm install qrcode-terminal first
const qrcode = require('qrcode-terminal');

const RENDER_URL = 'https://puff-proof-server.onrender.com';

console.log('\n📱 Scan to download APK:\n');
qrcode.generate(RENDER_URL, { small: true });
console.log(`\n🔗 URL: ${RENDER_URL}\n`);