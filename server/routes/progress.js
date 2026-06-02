const router   = require('express').Router()
const Progress = require('../models/Progress')
const { protect } = require('../middleware/auth')

// Helper: get or create progress doc
const getOrCreate = async (userId) => {
  let p = await Progress.findOne({ user: userId })
  if (!p) p = await Progress.create({ user: userId })
  return p
}

// ── GET /api/progress ─────────────────────────────────────────────────────────
router.get('/', protect, async (req, res) => {
  try {
    const progress = await getOrCreate(req.user._id)
    res.json(progress)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── POST /api/progress/topic — mark topic complete ────────────────────────────
router.post('/topic', protect, async (req, res) => {
  try {
    const { hub, topicId, status } = req.body  // topicId = index (number)
    const progress = await getOrCreate(req.user._id)

    if (status === 'completed' && !progress[hub].completed.includes(topicId)) {
      progress[hub].completed.push(topicId)
      await checkAchievements(progress)
      await progress.save()
    }

    res.json({ hub, topicId, completed: progress[hub].completed })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── POST /api/progress/day ────────────────────────────────────────────────────
router.post('/day', protect, async (req, res) => {
  try {
    const { day, tasksCompleted } = req.body
    const progress = await getOrCreate(req.user._id)

    progress.dayProgress.set(String(day), { tasksCompleted, completedAt: new Date() })
    if (day > progress.currentDay) progress.currentDay = day

    await progress.save()
    res.json({ day, tasksCompleted, currentDay: progress.currentDay })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── POST /api/progress/session — log study time ───────────────────────────────
router.post('/session', protect, async (req, res) => {
  try {
    const { minutes, hub } = req.body
    const progress = await getOrCreate(req.user._id)

    progress.totalMinutes += minutes
    progress.sessions.push({ minutes, hub, date: new Date() })

    // Update weekly minutes (day-of-week index 0=Mon)
    const dow = (new Date().getDay() + 6) % 7  // 0=Mon…6=Sun
    progress.weeklyMinutes[dow] = (progress.weeklyMinutes[dow] || 0) + minutes

    // Update streak
    const today     = new Date().toDateString()
    const lastStudy = progress.lastStudyDate?.toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()

    if (lastStudy === today) {
      // Already counted today
    } else if (lastStudy === yesterday) {
      progress.streak += 1
    } else if (!lastStudy) {
      progress.streak = 1
    } else {
      progress.streak = 1  // Broke streak
    }

    if (progress.streak > progress.maxStreak) progress.maxStreak = progress.streak
    progress.lastStudyDate = new Date()

    await progress.save()

    res.json({
      totalHours:   Math.round(progress.totalMinutes / 60 * 10) / 10,
      weeklyHours:  progress.weeklyMinutes.map(m => Math.round(m / 60 * 10) / 10),
      streak:       progress.streak,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ── Achievements checker ──────────────────────────────────────────────────────
async function checkAchievements(progress) {
  const add = (id) => {
    if (!progress.achievements.includes(id)) progress.achievements.push(id)
  }
  if (progress.streak >= 7)  add('streak_7')
  if (progress.streak >= 30) add('streak_30')
  if (progress.js.completed.length >= 24)    add('js_master')
  if (progress.dsa.completed.length >= 19)   add('dsa_master')
  if (progress.react.completed.length >= 25) add('react_master')
  if (progress.currentDay >= 60) add('job_ready')
}

module.exports = router
