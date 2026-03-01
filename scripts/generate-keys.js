const { generateKeyPairSync } = require('crypto');
const fs = require('fs');
const path = require('path');

function generateKeys() {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });

  const secretsDir = path.join(__dirname, '../secrets');
  if (!fs.existsSync(secretsDir)) {
    fs.mkdirSync(secretsDir);
    console.log('Created secrets directory');
  }

  fs.writeFileSync(path.join(secretsDir, 'private.pem'), privateKey);
  fs.writeFileSync(path.join(secretsDir, 'public.pem'), publicKey);
  console.log('Generated RSA keys in secrets/ directory');
}

generateKeys();
