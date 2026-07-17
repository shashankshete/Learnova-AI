const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  type: String,
  title: String,
  url: String
});

const SubtaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: String,
    default: null
  }
});

const ModuleSchema = new mongoose.Schema({
  id: String,
  title: String,
  description: String,
  completed: {
    type: Boolean,
    default: false
  },
  estimatedHours: Number,
  miniProject: String,
  learningObjectives: [String],
  subtasks: [SubtaskSchema],
  resources: [ResourceSchema]
});

const GoalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  career: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  hoursPerWeek: {
    type: Number,
    required: true
  },
  experience: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Paused', 'Completed'],
    default: 'Active'
  },
  roadmap: [ModuleSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Goal', GoalSchema);
