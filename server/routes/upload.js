const router = require('express').Router()
const multer = require('multer')
const path   = require('path')
const fs     = require('fs')
const { protect, adminOnly } = require('../middleware/auth')

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads')
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    cb(null, dir)
  },
  filename: (req, file, cb) => {
    const ext  = path.extname(file.originalname)
    const name = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`
    cb(null, name)
  },
})

const fileFilter = (req, file, cb) => {
  const allowed = ['.pdf', '.md', '.js', '.jsx', '.ts', '.tsx', '.txt']
  const ext     = path.extname(file.originalname).toLowerCase()
  if (allowed.includes(ext)) cb(null, true)
  else cb(new Error(`File type ${ext} not allowed`), false)
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
})

// ── POST /api/upload ──────────────────────────────────────────────────────────
router.post('/', protect, adminOnly, upload.array('files', 5), (req, res) => {
  if (!req.files?.length) return res.status(400).json({ message: 'No files uploaded' })

  const files = req.files.map(f => ({
    originalName: f.originalname,
    filename:     f.filename,
    size:         f.size,
    mimetype:     f.mimetype,
    url:          `/uploads/${f.filename}`,
  }))

  res.status(201).json({ message: `${files.length} file(s) uploaded`, files })
})

module.exports = router
