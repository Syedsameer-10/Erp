/**
 * src/components/pages/StudentsPage.tsx
 * 
 * Students management page with floating glass rows and staggered animations.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, Mail, Phone } from 'lucide-react';

const studentsData = [
    { id: 1, name: "Student 1", grade: "10th Grade", status: "Active", email: "student1@school.edu", phone: "+1 234 567 890" },
    { id: 2, name: "Student 2", grade: "11th Grade", status: "Warning", email: "student2@school.edu", phone: "+1 234 567 891" },
    { id: 3, name: "Student 3", grade: "10th Grade", status: "Active", email: "student3@school.edu", phone: "+1 234 567 892" },
    { id: 4, name: "Student 4", grade: "12th Grade", status: "Inactive", email: "student4@school.edu", phone: "+1 234 567 893" },
    { id: 5, name: "Student 5", grade: "9th Grade", status: "Active", email: "student5@school.edu", phone: "+1 234 567 894" },
    { id: 6, name: "Student 6", grade: "9th Grade", status: "Warning", email: "student6@school.edu", phone: "+1 234 567 895" },
];

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export const StudentsPage = () => {
    const [students] = useState(studentsData);

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Students</h1>
                    <p className="text-slate-400">Manage your student database and records</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    {/* Glass Search Bar */}
                    <div className="relative group w-full sm:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors duration-300" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-full leading-5 bg-white/5 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 sm:text-sm backdrop-blur-md transition-all duration-300 shadow-lg shadow-black/5"
                            placeholder="Search students..."
                        />
                    </div>

                    {/* Add Student Button with Shine Effect */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] transition-shadow w-full sm:w-auto"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <Plus size={18} />
                            Add Student
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000" />
                    </motion.button>
                </div>
            </div>

            {/* Floating Glass Table */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-4"
            >
                {/* Table Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-sm font-medium text-slate-400 uppercase tracking-wider">
                    <div className="col-span-4">Name</div>
                    <div className="col-span-2">Grade</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-3">Contact</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {/* Table Rows */}
                {students.map((student) => (
                    <motion.div
                        key={student.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                        className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group cursor-default"
                    >
                        {/* Name Column */}
                        <div className="col-span-1 md:col-span-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-inner ring-2 ring-white/10">
                                {student.name.charAt(0)}
                            </div>
                            <div>
                                <div className="font-semibold text-white text-lg md:text-base">{student.name}</div>
                                <div className="text-xs text-slate-400 font-mono">ID: #{student.id.toString().padStart(4, '0')}</div>
                            </div>
                        </div>

                        {/* Grade Column */}
                        <div className="col-span-1 md:col-span-2">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-slate-300">
                                {student.grade}
                            </span>
                        </div>

                        {/* Status Column */}
                        <div className="col-span-1 md:col-span-2">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${student.status === 'Active' ? 'bg-green-500/10 border-green-500/20 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]' :
                                student.status === 'Warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.2)]' :
                                    'bg-slate-500/10 border-slate-500/20 text-slate-400'
                                }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${student.status === 'Active' ? 'bg-green-400 animate-pulse' :
                                    student.status === 'Warning' ? 'bg-amber-400' :
                                        'bg-slate-400'
                                    }`} />
                                {student.status}
                            </div>
                        </div>

                        {/* Contact Column */}
                        <div className="col-span-1 md:col-span-3 space-y-1">
                            <div className="flex items-center gap-2 text-sm text-slate-300">
                                <Mail size={14} className="text-cyan-400" />
                                {student.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <Phone size={12} />
                                {student.phone}
                            </div>
                        </div>

                        {/* Actions Column */}
                        <div className="col-span-1 flex justify-end">
                            <button className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                                <MoreVertical size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};