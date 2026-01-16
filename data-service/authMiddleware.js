require('dotenv').config();
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;

  // Cek apakah header Authorization ada
  if (!auth) {
    return res
      .status(401)
      .json({ message: 'Header Authorization wajib diisi dengan format: Bearer <token>' });
  }

  // Wajib format: Authorization: Bearer <token>
  if (!auth.startsWith('Bearer ')) {
    return res
      .status(401)
      .json({ message: 'Format Authorization salah. Gunakan: Bearer <token>' });
  }

  const token = auth.slice(7); // hapus "Bearer "

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // simpan info user untuk handler berikutnya
    next();
  } catch (err) {
    return res
      .status(401)
      .json({
        message: 'Token tidak valid atau kadaluarsa',
        error: err.message
      });
  }
}

// 👇 Tambahkan baris ini
module.exports = authMiddleware;
