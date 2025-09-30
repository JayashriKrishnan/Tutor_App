import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IAvailability {
	day: string;
	start: string; // HH:mm
	end: string; // HH:mm
}

export interface ITutor extends Document {
	userId: Types.ObjectId;
	subjects: string[];
	bio?: string;
	ratePerHour?: number;
	availability?: IAvailability[];
}

const tutorSchema = new Schema<ITutor>(
	{
		userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
		subjects: [{ type: String, required: true }],
		bio: String,
		ratePerHour: Number,
		availability: [
			{
				day: String,
				start: String,
				end: String,
			},
		],
	},
	{ timestamps: true }
);

export const Tutor: Model<ITutor> =
	mongoose.models.Tutor || mongoose.model<ITutor>('Tutor', tutorSchema);


