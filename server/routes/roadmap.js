const router = require('express').Router()
const { protect } = require('../middleware/auth')
const { DAYS_60 } = require('../utils/roadmapData')

// ── GET /api/roadmap ──────────────────────────────────────────────────────────
router.get('/', protect, (req, res) => {
  res.json(DAYS_60)
})

// ── GET /api/roadmap/:day ─────────────────────────────────────────────────────
router.get('/:day', protect, (req, res) => {
  const day = parseInt(req.params.day)
  const plan = DAYS_60.find(d => d.day === day)
  if (!plan) return res.status(404).json({ message: `Day ${day} not found` })
  res.json(plan)
})

module.exports = router
