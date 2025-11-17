
import React, { useEffect, useState } from 'react';
import { DailyEntry, Mood, MealItem, Meals } from '../types';
import MoodSelector from '../components/MoodSelector';
import { GlassIcon } from '../constants';
import { getMotivationalQuote } from '../services/geminiService';

const MealCard: React.FC<{
    title: string;
    meal: MealItem;
    onUpdate: (item: MealItem) => void;
}> = ({ title, meal, onUpdate }) => {
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                onUpdate({ ...meal, image: event.target?.result as string });
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-slate-600 mb-2">{title}</h3>
            {meal.image && <img src={meal.image} alt={title} className="rounded-lg mb-2 w-full h-32 object-cover" />}
            <textarea
                value={meal.text}
                onChange={(e) => onUpdate({ ...meal, text: e.target.value })}
                placeholder={`ماذا أكلت في ${title.toLowerCase()}؟`}
                className="w-full p-2 border border-slate-200 rounded-lg focus:ring-pink-400 focus:border-pink-400"
                rows={2}
            />
            <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm mt-2 text-slate-500 file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"/>
        </div>
    );
};


const JournalScreen: React.FC<{ 
    data: DailyEntry | null;
    onSetMood: (mood: Mood) => void;
    onUpdateTaskText: (id: string, text: string) => void;
    onToggleTask: (id: string) => void;
    onIncrementWater: () => void;
    onDecrementWater: () => void;
    onUpdateMeal: (mealType: keyof Meals, mealItem: MealItem) => void;
    onUpdateNotes: (notes: string) => void;
    onSetQuote: (quote: string) => void;
}> = ({ data, onSetMood, onUpdateTaskText, onToggleTask, onIncrementWater, onDecrementWater, onUpdateMeal, onUpdateNotes, onSetQuote }) => {
    
    useEffect(() => {
        if(data && !data.quote){
            getMotivationalQuote().then(onSetQuote);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data?.date]);

    if (!data) return <div className="p-4 text-center">جاري التحميل...</div>;

    return (
        <div className="p-4 md:p-6 space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">يومياتي</h1>
            <p className="text-slate-500">{new Date(data.date).toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

            {data.quote && (
                <div className="bg-pink-50 border-r-4 border-pink-400 p-4 rounded-r-lg">
                    <p className="text-pink-800 italic">"{data.quote}"</p>
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm p-4">
                <h2 className="text-lg font-semibold text-slate-600 mb-3">كيف تشعر اليوم؟</h2>
                <MoodSelector selectedMood={data.mood} onSelectMood={onSetMood} />
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-4">
                <h2 className="text-lg font-semibold text-slate-600 mb-3">المهام الرئيسية</h2>
                <div className="space-y-3">
                    {data.tasks.map(task => (
                        <div key={task.id} className="flex items-center space-x-3 space-x-reverse">
                             <input type="checkbox" checked={task.completed} onChange={() => onToggleTask(task.id)} className="h-5 w-5 rounded border-slate-300 text-pink-500 focus:ring-pink-400" />
                             <input type="text" value={task.text} onChange={(e) => onUpdateTaskText(task.id, e.target.value)} className={`flex-1 p-1 rounded-md bg-transparent focus:bg-slate-100 ${task.completed ? 'line-through text-slate-400' : ''}`} />
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm p-4">
                <h2 className="text-lg font-semibold text-slate-600 mb-3">شرب الماء</h2>
                <div className="flex items-center justify-center gap-4">
                    <button onClick={onIncrementWater} className="bg-blue-500 text-white rounded-full p-2 w-10 h-10 text-xl font-bold">+</button>
                    <div className="flex items-center gap-2 text-blue-600">
                        <GlassIcon className="w-8 h-8" />
                        <span className="text-3xl font-bold">{data.waterIntake}</span>
                    </div>
                    <button onClick={onDecrementWater} className="bg-blue-500 text-white rounded-full p-2 w-10 h-10 text-xl font-bold">-</button>
                </div>
            </div>
            
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-700">الوجبات</h2>
                <MealCard title="الفطور" meal={data.meals.breakfast} onUpdate={(item) => onUpdateMeal('breakfast', item)} />
                <MealCard title="الغداء" meal={data.meals.lunch} onUpdate={(item) => onUpdateMeal('lunch', item)} />
                <MealCard title="العشاء" meal={data.meals.dinner} onUpdate={(item) => onUpdateMeal('dinner', item)} />
            </div>
            
            <div className="bg-white p-4 rounded-2xl shadow-sm">
                <h2 className="text-lg font-semibold text-slate-600 mb-3">ملاحظات اليوم</h2>
                <textarea
                    value={data.notes}
                    onChange={(e) => onUpdateNotes(e.target.value)}
                    placeholder="اكتب أفكارك، مشاعرك، أو أي شيء يدور في ذهنك..."
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-pink-400 focus:border-pink-400"
                    rows={5}
                />
            </div>
        </div>
    );
};

export default JournalScreen;
