import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from './models/Student';
import User from './models/User';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/schoolwise';

const students = [
    { name: "Student 1", grade: "10th Grade", status: "Active", email: "student1@school.edu", phone: "+1 234 567 890" },
    { name: "Student 2", grade: "11th Grade", status: "Warning", email: "student2@school.edu", phone: "+1 234 567 891" },
    { name: "Student 3", grade: "10th Grade", status: "Active", email: "student3@school.edu", phone: "+1 234 567 892" },
    { name: "Student 4", grade: "12th Grade", status: "Inactive", email: "student4@school.edu", phone: "+1 234 567 893" },
    { name: "Student 5", grade: "9th Grade", status: "Active", email: "student5@school.edu", phone: "+1 234 567 894" },
    { name: "Student 6", grade: "9th Grade", status: "Warning", email: "student6@school.edu", phone: "+1 234 567 895" },
];

const users = [
    { name: "Admin 1", email: "admin@school.edu", password: "password" },
    { name: "Teacher 1", email: "teacher@school.edu", password: "password" },
    { name: "Student 1", email: "student@school.edu", password: "password" }
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await Student.deleteMany({});
        await User.deleteMany({});
        console.log('Cleared existing data');

        // Insert new data
        await Student.insertMany(students);
        for (const user of users) {
            await User.create(user);
        }
        console.log('Seeded students and users successfully');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
