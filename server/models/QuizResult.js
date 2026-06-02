const mongoose = require('mongoose')

const quizResultSchema = new mongoose.Schema({
  user: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'User',
    required: true,
  },
  hub: {
    type:     String,
    enum:     ['js', 'dsa', 'react'],
    required: true,
  },
  topicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref:  'Topic',
  },
  score:       { type: Number, required: true },   // 0–100
  totalQ:      { type: Number, required: true },
  correctQ:    { type: Number, required: true },
  timeTakenMs: { type: Number },
  answers: [{
    questionIndex: Number,
    selected:      Number,
    correct:       Boolean,
  }],
  completedAt: { type: Date, default: Date.now },
}, { timestamps: true })

// Index for fast user lookups
quizResultSchema.index({ user: 1, completedAt: -1 })

module.exports = mongoose.model('QuizResult', quizResultSchema)
