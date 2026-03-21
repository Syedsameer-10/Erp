import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
    name: string;
    grade: string;
    status: 'Active' | 'Inactive' | 'Warning';
    email: string;
    phone: string;
    createdAt: Date;
}

const StudentSchema: Schema = new Schema({
    name: { type: String, required: [true, 'Please add a name'] },
    grade: { type: String, required: [true, 'Please add a grade'] },
    status: { type: String, required: true, enum: ['Active', 'Inactive', 'Warning'], default: 'Active' },
    email: { type: String, required: [true, 'Please add an email'], unique: true },
    phone: { type: String, required: [true, 'Please add a phone number'] },
}, {
    timestamps: true
});

export default mongoose.model<IStudent>('Student', StudentSchema);
