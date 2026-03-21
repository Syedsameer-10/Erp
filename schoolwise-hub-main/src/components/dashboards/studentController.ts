import { Request, Response } from 'express';
import Student from '../models/Student';

// @desc    Get all students
// @route   GET /api/students
export const getStudents = async (req: Request, res: Response) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.status(200).json(students);
    } catch (error: any) {  
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a student
// @route   POST /api/students
export const createStudent = async (req: Request, res: Response) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error: any) {  
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a student
// @route   PUT /api/students/:id
export const updateStudent = async (req: Request, res: Response) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);
    } catch (error: any) {  
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
export const deleteStudent = async (req: Request, res: Response) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ id: req.params.id });
    } catch (error: any) {  
        res.status(400).json({ message: error.message });
    }
};