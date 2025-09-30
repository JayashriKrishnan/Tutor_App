import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type BookingStatus = 'confirmed' | 'cancelled';

export interface IBooking extends Document {
	studentId: Types.ObjectId;
	tutorId: Types.ObjectId;
	startTime: Date;
	endTime: Date;
	status: BookingStatus;
	notes?: string;
}

const bookingSchema = new Schema<IBooking>(
	{
		studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
		tutorId: { type: Schema.Types.ObjectId, ref: 'Tutor', required: true, index: true },
		startTime: { type: Date, required: true },
		endTime: { type: Date, required: true },
		status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
		notes: String,
	},
	{ timestamps: true }
);

export const Booking: Model<IBooking> =
	mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);


