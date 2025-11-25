import mongoose, { Schema, Document } from 'mongoose';

export interface IDriver extends Document {
  email: string;
  driving?: boolean;
  geometry?: IPoint;
}
export interface IPoint {
  type: 'Point';
  coordinates: [number, number];
}

const PointSchema = new Schema<IPoint>({
  type: { type: String, enum: ['Point'], required: true },
  coordinates: { type: [Number], index: '2dsphere' },
});

const DriverSchema = new Schema<IDriver>({
  email: { type: String, required: true, unique: true, trim: true },
  driving: { type: Boolean, default: false },
  geometry: { type: PointSchema, required: false },
});

export const Driver = mongoose.model('driver', DriverSchema);
