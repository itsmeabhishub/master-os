const mongoose = require('mongoose')

const studySessionSchema = new mongoose.Schema({
  date:    { type: Date,   default: Date.now },
  minutes: { type: Number, required: true },
  hub:     { type: String, enum: ['js', 'dsa', 'react', 'general'] },
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
})

const progressSchema = new mongoose.Schema({
  user: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'User',
    required: true,
    unique:   true,
  },

  // Streak
  streak:        { type: Number, default: 0 },
  maxStreak:     { type: Number, default: 0 },
  lastStudyDate: { type: Date },

  // Study hours
  totalMinutes:  { type: Number, default: 0 },
  weeklyMinutes: { type: [Number], default: [0,0,0,0,0,0,0] },

  // Hub completion (store array of topic indices or ObjectIds)
  js: {
    completed: [{ type: Number }],  // topic indices
    total:     { type: Number, default: 24 },
  },
  dsa: {
    completed: [{ type: Number }],
    total:     { type: Number, default: 19 },
  },
  react: {
    completed: [{ type: Number }],
    total:     { type: Number, default: 25 },
  },

  // Day progress
  currentDay:  { type: Number, default: 1 },
  dayProgress: {
    type: Map,
    of: {
      tasksCompleted: [Number],
      completedAt:    Date,
    },
    default: {},
  },

  // Sessions log
  sessions: [studySessionSchema],

  // Achievements earned
  achievements: [{ type: String }],

}, { timestamps: true })

// Virtual: total hours
progressSchema.virtual('totalHours').get(function () {
  return Math.round(this.totalMinutes / 60 * 10) / 10
})

// Virtual: overall %
progressSchema.virtual('overallPct').get(function () {
  const done  = this.js.completed.length + this.dsa.completed.length + this.react.completed.length
  const total = this.js.total + this.dsa.total + this.react.total
  return Math.round((done / total) * 100)
})

progressSchema.set('toJSON', { virtuals: true })

module.exports = mongoose.model('Progress', progressSchema)
