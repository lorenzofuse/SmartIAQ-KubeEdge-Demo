
const QRCode = require('qrcode');
const path = require('path');


const TEXT = process.env.QR_TEXT 
  || 'https://raw.githubusercontent.com/lorenzofuse/SmartIAQ-KubeEdge-Demo/main/SmartIAQ.mp4';

const OUT  = process.env.QR_OUT || 'qr_smartiaq.png';

(async () => {
  try {
    await QRCode.toFile(path.resolve(OUT), TEXT, {
      errorCorrectionLevel: 'M',
      margin: 2,
      scale: 8
    });
    console.log(`QR generato: ${OUT}\nContenuto: ${TEXT}`);
  } catch (err) {
    console.error('Errore generazione QR:', err);
    process.exit(1);
  }
})();
