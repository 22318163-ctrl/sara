
import React, { useState } from 'react';
import { Habit, UserHabit } from '../types';
import ProgressBar from '../components/ProgressBar';
import { PlusIcon } from '../constants';

interface HabitCardProps {
    habit: Habit;
    onToggle: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
    return (
        <div className={`bg-white p-4 rounded-2xl shadow-sm flex items-center transition-all duration-300 ${habit.completed ? 'bg-pink-50' : ''}`}>
            <div className="text-3xl mr-4 ml-2">{habit.icon}</div>
            <div className="flex-grow">
                <p className={`text-slate-700 font-medium ${habit.completed ? 'line-through text-slate-400' : ''}`}>{habit.name}</p>
            </div>
            <input
                type="checkbox"
                checked={habit.completed}
                onChange={() => onToggle(habit.id)}
                className="h-6 w-6 rounded-md border-slate-300 text-pink-500 focus:ring-pink-400 cursor-pointer"
            />
        </div>
    );
};


const AddHabitForm: React.FC<{ onAddHabit: (name: string, icon: string) => void, onCancel: () => void }> = ({ onAddHabit, onCancel }) => {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('💪');
    const popularIcons = ['💪', '🧠', '💧', '🥗', '😴', '☀️', '🌙', '❤️', '✅'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onAddHabit(name, icon);
            setName('');
        }
    };
    
    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm my-4">
            <h3 className="font-semibold mb-2 text-slate-600">إضافة عادة جديدة</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="اسم العادة (مثال: المشي 30 دقيقة)"
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-pink-400 focus:border-pink-400"
                />
                 <div className="flex items-center gap-2">
                    <label className="text-slate-600">اختر أيقونة:</label>
                    <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                        {popularIcons.map(i => (
                            <button key={i} type="button" onClick={() => setIcon(i)} className={`text-2xl p-1 rounded-md ${icon === i ? 'bg-pink-200' : ''}`}>{i}</button>
                        ))}
                    </div>
                </div>
                <div className="flex gap-2">
                    <button type="submit" className="flex-1 bg-pink-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-pink-600 transition-colors">
                        إضافة
                    </button>
                    <button type="button" onClick={onCancel} className="flex-1 bg-slate-200 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors">
                        إلغاء
                    </button>
                </div>
            </form>
        </div>
    );
};


const HabitsScreen: React.FC<{ habits: Habit[], userHabits: UserHabit[], onToggleHabit: (id: string) => void, onAddHabit: (name: string, icon: string) => void }> = ({ habits, onToggleHabit, onAddHabit }) => {
    const [isAdding, setIsAdding] = useState(false);
    const completedCount = habits.filter(h => h.completed).length;
    const totalCount = habits.length;
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    
    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="flex justify-between items-center">
                 <h1 className="text-3xl font-bold text-slate-800">عاداتي اليومية</h1>
                 <button onClick={() => setIsAdding(prev => !prev)} className="bg-pink-100 text-pink-600 rounded-full p-2 hover:bg-pink-200 transition-colors">
                    <PlusIcon className="w-6 h-6"/>
                </button>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-slate-500">
                    <span>التقدم</span>
                    <span>{completedCount}/{totalCount}</span>
                </div>
                <ProgressBar percentage={progress} />
            </div>
            
            {isAdding && <AddHabitForm onAddHabit={onAddHabit} onCancel={() => setIsAdding(false)} />}

            <div className="space-y-4">
                {habits.map(habit => (
                    <HabitCard key={habit.id} habit={habit} onToggle={onToggleHabit} />
                ))}
            </div>
        </div>
    );
};

export default HabitsScreen;
