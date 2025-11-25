import mongoose, { Schema } from 'mongoose';

const DriverSchema = new Schema({
  email: { type: String, required: true, unique: true, trim: true },
  driving: { type: Boolean, default: false },
});

export const Driver = mongoose.model('driver', DriverSchema);
