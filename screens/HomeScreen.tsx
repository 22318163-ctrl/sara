
import React from 'react';
import { DailyEntry, Mood, Task } from '../types';
import { useJournalData } from '../hooks/useJournalData';
import ProgressCircle from '../components/ProgressCircle';
import MoodSelector from '../components/MoodSelector';
import { GlassIcon } from '../constants';

const TaskItem: React.FC<{ task: Task, onToggle: (id: string) => void }> = ({ task, onToggle }) => (
    <div className="flex items-center space-x-3 space-x-reverse">
        <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="h-5 w-5 rounded border-slate-300 text-pink-500 focus:ring-pink-400"
        />
        <span className={`flex-1 ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
            {task.text}
        </span>
    </div>
);


const HomeScreen: React.FC<{ data: DailyEntry | null, onSetMood: (mood: Mood) => void, onToggleTask: (id: string) => void, onIncrementWater: () => void }> = ({ data, onSetMood, onToggleTask, onIncrementWater }) => {
    if (!data) return <div className="p-4 text-center">جاري التحميل...</div>;

    const habitProgress = data.habits.length > 0 ? (data.habits.filter(h => h.completed).length / data.habits.length) * 100 : 0;

    return (
        <div className="p-4 md:p-6 space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">ملخص اليوم</h1>

            <div className="bg-white rounded-2xl shadow-sm p-4">
                <h2 className="text-lg font-semibold text-slate-600 mb-3">مزاج اليوم</h2>
                <MoodSelector selectedMood={data.mood} onSelectMood={onSetMood} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center">
                    <h2 className="text-lg font-semibold text-slate-600 mb-4">إنجاز العادات</h2>
                    <ProgressCircle percentage={habitProgress} size={120} strokeWidth={12}/>
                </div>

                <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center">
                     <h2 className="text-lg font-semibold text-slate-600 mb-4">شرب الماء</h2>
                     <div className="flex items-center gap-4">
                        <button onClick={onIncrementWater} className="bg-blue-100 text-blue-600 rounded-full p-4 hover:bg-blue-200 transition-colors">
                            <GlassIcon className="w-8 h-8"/>
                        </button>
                        <div className="text-center">
                            <p className="text-5xl font-bold text-slate-700">{data.waterIntake}</p>
                            <p className="text-slate-500">أكواب</p>
                        </div>
                     </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-600 mb-4">مهام اليوم</h2>
                    <div className="space-y-4">
                       {data.tasks.map(task => <TaskItem key={task.id} task={task} onToggle={onToggleTask} />)}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-600 mb-4">الوجبات</h2>
                    <div className="space-y-3 text-slate-600">
                        <p><span className="font-semibold text-pink-500">الفطور:</span> {data.meals.breakfast.text || 'لم يتم التسجيل'}</p>
                        <p><span className="font-semibold text-pink-500">الغداء:</span> {data.meals.lunch.text || 'لم يتم التسجيل'}</p>
                        <p><span className="font-semibold text-pink-500">العشاء:</span> {data.meals.dinner.text || 'لم يتم التسجيل'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeScreen;
