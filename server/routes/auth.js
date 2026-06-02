const router   = require('express').Router()
const { body, validationResult } = require('express-validator')
const User     = require('../models/User')
const Progress = require('../models/Progress')
const { protect, generateToken } = require('../middleware/auth')

// Helper: send validation errors
const validate = (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg })
  }
  return null
}

// ── POST /api/auth/register ───────────────────────────────────────────────────
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be 8+ characters'),
  ],
  async (req, res) => {
    const err = validate(req, res); if (err) return

    try {
      const { name, email, password } = req.body
      if (await User.findOne({ email })) {
        return res.status(409).json({ message: 'Email already registered' })
      }

      const user     = await User.create({ name, email, password })
      const token    = generateToken(user._id)

      // Bootstrap empty progress doc
      await Progress.create({ user: user._id })

      res.status(201).json({ user, token })
    } catch (err) {
      console.error(err)
      res.status(500).json({ message: 'Server error' })
    }
  }
)

// ── POST /api/auth/login ──────────────────────────────────────────────────────
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  async (req, res) => {
    const err = validate(req, res); if (err) return

    try {
      const { email, password } = req.body
      const user = await User.findOne({ email }).select('+password')
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid email or password' })
      }

      user.lastLoginAt = new Date()
      await user.save()

      const token = generateToken(user._id)
      res.json({ user: user.toJSON(), token })
    } catch (err) {
      console.error(err)
      res.status(500).json({ message: 'Server error' })
    }
  }
)

// ── GET /api/auth/me ──────────────────────────────────────────────────────────
router.get('/me', protect, async (req, res) => {
  res.json(req.user)
})

// ── PUT /api/auth/me ──────────────────────────────────────────────────────────
router.put('/me', protect, async (req, res) => {
  try {
    const { name, avatar } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { name, avatar } },
      { new: true, runValidators: true }
    )
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
