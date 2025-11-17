
import React from 'react';
import { View } from '../types';
import { HomeIcon, HeartIcon, BookOpenIcon, ChartBarIcon, PencilSquareIcon } from '../constants';

interface BottomNavProps {
    activeView: View;
    setActiveView: (view: View) => void;
}

interface NavItemProps {
    view: View;
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ label, icon, isActive, onClick }) => {
    const activeClass = 'text-pink-500';
    const inactiveClass = 'text-slate-400';
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? activeClass : inactiveClass}`}
        >
            <div className="w-6 h-6">{icon}</div>
            <span className="text-xs mt-1">{label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
    const navItems: { view: View; label: string; icon: React.ReactNode }[] = [
        { view: 'home', label: 'الرئيسية', icon: <HomeIcon /> },
        { view: 'habits', label: 'العادات', icon: <HeartIcon /> },
        { view: 'journal', label: 'يومي', icon: <BookOpenIcon /> },
        { view: 'stats', label: 'إحصائيات', icon: <ChartBarIcon /> },
        { view: 'myspace', label: 'مساحتي', icon: <PencilSquareIcon /> },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-sm border-t border-slate-200 shadow-t-lg z-50">
            <div className="flex justify-around h-full max-w-lg mx-auto">
                {navItems.map(item => (
                    <NavItem
                        key={item.view}
                        view={item.view}
                        label={item.label}
                        icon={item.icon}
                        isActive={activeView === item.view}
                        onClick={() => setActiveView(item.view)}
                    />
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
