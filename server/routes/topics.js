const router = require('express').Router()
const Topic  = require('../models/Topic')
const { protect, adminOnly } = require('../middleware/auth')

// ── GET /api/topics?hub=js ────────────────────────────────────────────────────
router.get('/', protect, async (req, res) => {
  try {
    const { hub, search } = req.query
    const filter = { isPublished: true }
    if (hub)    filter.hub   = hub
    if (search) filter.title = { $regex: search, $options: 'i' }

    const topics = await Topic.find(filter).sort({ order: 1, createdAt: 1 }).lean()
    res.json(topics)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── GET /api/topics/:id ───────────────────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id)
    if (!topic) return res.status(404).json({ message: 'Topic not found' })
    res.json(topic)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── POST /api/topics (admin) ──────────────────────────────────────────────────
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const topic = await Topic.create({ ...req.body, createdBy: req.user._id })
    res.status(201).json(topic)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// ── PUT /api/topics/:id (admin) ───────────────────────────────────────────────
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const topic = await Topic.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!topic) return res.status(404).json({ message: 'Topic not found' })
    res.json(topic)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// ── DELETE /api/topics/:id (admin) ────────────────────────────────────────────
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const topic = await Topic.findByIdAndDelete(req.params.id)
    if (!topic) return res.status(404).json({ message: 'Topic not found' })
    res.json({ message: 'Topic deleted', id: req.params.id })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
