const mongoose = require('mongoose')

const codeExampleSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  code:     { type: String, required: true },
  language: { type: String, default: 'javascript' },
  level:    { type: String, enum: ['basic', 'advanced', 'expert'], default: 'basic' },
})

const quizQuestionSchema = new mongoose.Schema({
  question:    { type: String, required: true },
  options:     [{ type: String, required: true }],
  answer:      { type: Number, required: true },  // index of correct option
  explanation: { type: String },
})

const practiceSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  description:{ type: String },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  leetcodeUrl:{ type: String },
  solution:   { type: String },
})

const topicSchema = new mongoose.Schema({
  hub: {
    type:     String,
    enum:     ['js', 'dsa', 'react'],
    required: true,
    index:    true,
  },
  title: {
    type:     String,
    required: [true, 'Topic title is required'],
    trim:     true,
  },
  slug: {
    type:   String,
    unique: true,
    lowercase: true,
  },
  order: { type: Number, default: 0 },
  difficulty: {
    type:    String,
    enum:    ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Intermediate',
  },

  // Rich content
  theory:          { type: String, default: '' },   // Markdown
  realWorldExample:{ type: String, default: '' },
  commonMistakes:  [{ type: String }],
  revisionNotes:   [{ type: String }],

  // Media
  youtubeUrl:  { type: String, default: '' },
  diagrams:    [{ type: String }],  // image URLs

  // Structured content
  codeExamples: [codeExampleSchema],
  quiz:         [quizQuestionSchema],
  practice:     [practiceSchema],

  // Interview
  interviewQA: [{
    question: { type: String },
    answer:   { type: String },
    level:    { type: String, enum: ['junior', 'mid', 'senior'], default: 'mid' },
  }],

  isPublished: { type: Boolean, default: true },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

// Auto-generate slug from title
topicSchema.pre('save', function (next) {
  if (!this.slug) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
  next()
})

module.exports = mongoose.model('Topic', topicSchema)
