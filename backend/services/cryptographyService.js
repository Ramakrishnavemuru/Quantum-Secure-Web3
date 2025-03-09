const crypto = require('crypto');
exports.encryptData = (data) => {
  const algorithm = 'aes-256-cbc';
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(data, 'utf-8', 'hex');
  encrypted += cipher.final('hex');
  return { encryptedData: encrypted, key: key.toString('hex'), iv: iv.toString('hex') };
};
module.exports = { encryptData };
