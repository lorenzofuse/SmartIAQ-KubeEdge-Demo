const QRCode = require('qrcode');

const URL_PAGES = 'https://lorenzofuse.github.io/SmartIAQ-KubeEdge-Demo/';

QRCode.toFile('qr_smartiaq.png', URL_PAGES, {
  errorCorrectionLevel: 'M',
  margin: 2,
  scale: 8
}).then(() => console.log('QR generato per:', URL_PAGES));
