import mongoose, { Schema, Document, Model } from 'mongoose';

export type UserRole = 'student' | 'tutor' | 'admin';

export interface IUser extends Document {
	name: string;
	email: string;
	passwordHash: string;
	role: UserRole;
}

const userSchema = new Schema<IUser>(
	{
		name: { type: String, required: true },
		email: { type: String, required: true, unique: true, index: true },
		passwordHash: { type: String, required: true },
		role: { type: String, enum: ['student', 'tutor', 'admin'], default: 'student' },
	},
	{ timestamps: true }
);

export const User: Model<IUser> =
	mongoose.models.User || mongoose.model<IUser>('User', userSchema);


