// Run with: npx tsx scripts/seed.ts
// Requires MONGO_URI in environment (or .env.local)

import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['Admin', 'Member'], default: 'Member' },
});

const boardSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  columns: { type: [String], default: ['To Do', 'In Progress', 'Review', 'Done'] },
});

const User  = mongoose.models.User  ?? mongoose.model('User',  userSchema);
const Board = mongoose.models.Board ?? mongoose.model('Board', boardSchema);

async function seed() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/kanban';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Board.deleteMany({});

  // Create admin with hashed password
  const adminHash  = await bcrypt.hash('Admin123', 10);
  const memberHash = await bcrypt.hash('Member123', 10);

  await User.insertMany([
    { email: 'admin@admin.com', password: adminHash,  role: 'Admin'  },
    { email: 'member@member.com', password: memberHash, role: 'Member' },
  ]);

  await Board.insertMany([
    { name: 'Product Roadmap' },
    { name: 'Engineering Sprint' },
  ]);

  console.log('Seed complete');
  await mongoose.disconnect();
}

seed().catch(console.error);
