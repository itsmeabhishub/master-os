const router     = require('express').Router()
const QuizResult = require('../models/QuizResult')
const { protect, adminOnly } = require('../middleware/auth')

// ── POST /api/quiz/results — submit quiz ──────────────────────────────────────
router.post('/results', protect, async (req, res) => {
  try {
    const { hub, topicId, score, answers, totalQ, correctQ, timeTakenMs } = req.body
    const result = await QuizResult.create({
      user: req.user._id,
      hub, topicId, score, answers,
      totalQ:     totalQ || answers?.length || 5,
      correctQ:   correctQ || Math.round((score / 100) * (totalQ || 5)),
      timeTakenMs,
    })
    res.status(201).json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── GET /api/quiz/results — get user's history ────────────────────────────────
router.get('/results', protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ user: req.user._id })
      .sort({ completedAt: -1 })
      .limit(50)
      .lean()
    res.json(results)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── GET /api/quiz/stats — summary stats ───────────────────────────────────────
router.get('/stats', protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ user: req.user._id }).lean()
    const avg = results.length
      ? Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)
      : 0
    const byHub = { js: [], dsa: [], react: [] }
    results.forEach(r => byHub[r.hub]?.push(r.score))
    res.json({
      totalQuizzes: results.length,
      avgScore: avg,
      byHub: Object.fromEntries(
        Object.entries(byHub).map(([hub, scores]) => [
          hub,
          { count: scores.length, avg: scores.length ? Math.round(scores.reduce((a,b) => a+b,0)/scores.length) : 0 }
        ])
      ),
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── GET /api/quiz/all-results (admin) ─────────────────────────────────────────
router.get('/all-results', protect, adminOnly, async (req, res) => {
  try {
    const results = await QuizResult.find()
      .populate('user', 'name email')
      .sort({ completedAt: -1 })
      .limit(200)
      .lean()
    res.json(results)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
