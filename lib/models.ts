import mongoose from 'mongoose';

// Guard against model re-registration in hot-reload / serverless environments
// mongoose.models caches compiled models; we only compile if not already done.

const userSchema = new mongoose.Schema({
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },  // stored as bcrypt hash
  role:     { type: String, enum: ['Admin', 'Member'], default: 'Member' },
});

const boardSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  columns: { type: [String], default: ['To Do', 'In Progress', 'Review', 'Done'] },
});

const taskSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, default: '' },
  priority:    { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status:      { type: String, default: 'To Do' },
  assigneeId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  boardId:     { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
  dueDate:     { type: Date },
  comments: [{
    text:      { type: String, required: true },
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

const activitySchema = new mongoose.Schema({
  taskId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  action:    { type: String, required: true },
  details:   { type: String },
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

export const User     = mongoose.models.User     ?? mongoose.model('User',     userSchema);
export const Board    = mongoose.models.Board    ?? mongoose.model('Board',    boardSchema);
export const Task     = mongoose.models.Task     ?? mongoose.model('Task',     taskSchema);
export const Activity = mongoose.models.Activity ?? mongoose.model('Activity', activitySchema);
