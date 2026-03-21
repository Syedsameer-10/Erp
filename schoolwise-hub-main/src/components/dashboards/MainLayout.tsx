/**
 * src/components/layout/MainLayout.tsx
 * 
 * Main layout component implementing the Glassmorphism design system.
 * Includes animated mesh background and interactive sidebar.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, BookOpen, Settings, LogOut, Menu, X } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (  
    <motion.div
        whileHover={{ scale: 1.02, x: 5 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 ${active
            ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]'
            : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
    >
        <Icon size={20} className={active ? 'text-cyan-400' : ''} />
        <span className="font-medium whitespace-nowrap overflow-hidden">{label}</span>
        {active && (
            <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 w-1 h-8 bg-cyan-400 rounded-r-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"
            />
        )}
    </motion.div>
);

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('Students'); // Defaulting to Students for this demo

    return (
        <div className="min-h-screen w-full bg-slate-950 text-white overflow-hidden relative selection:bg-cyan-500/30 font-sans">
            {/* Layer 1: Animated Mesh Gradient Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/20 blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] animate-pulse delay-1000" />
                <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse delay-2000" />
            </div>

            <div className="relative z-10 flex h-screen">
                {/* Layer 2: Glass Sidebar */}
                <motion.aside
                    initial={{ width: 280 }}
                    animate={{ width: isSidebarOpen ? 280 : 80 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="h-full bg-slate-900/40 backdrop-blur-xl border-r border-white/10 flex flex-col z-20"
                >
                    <div className="p-6 flex items-center justify-between">
                        {isSidebarOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent whitespace-nowrap"
                            >
                                SchoolWise
                            </motion.div>
                        )}
                        <button
                            onClick={() => setSidebarOpen(!isSidebarOpen)}
                            className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                        >
                            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    <nav className="flex-1 px-4 space-y-2 mt-4 overflow-hidden">
                        <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                        <SidebarItem icon={Users} label="Students" active={activeTab === 'Students'} onClick={() => setActiveTab('Students')} />
                        <SidebarItem icon={BookOpen} label="Courses" active={activeTab === 'Courses'} onClick={() => setActiveTab('Courses')} />
                        <SidebarItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
                    </nav>

                    <div className="p-4 border-t border-white/10 overflow-hidden">
                        <SidebarItem icon={LogOut} label="Logout" active={false} onClick={() => { }} />
                    </div>
                </motion.aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {children}
                </main>
            </div>
        </div>
    );
};