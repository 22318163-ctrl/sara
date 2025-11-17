import React, { useMemo } from 'react';
// FIX: Imported DailyEntry to use for type casting and annotations.
import { JournalData, Mood, DailyEntry } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const moodColors: { [key in Mood]: string } = {
    [Mood.Happy]: '#f472b6', // pink-400
    [Mood.Pleased]: '#a78bfa', // violet-400
    [Mood.Neutral]: '#60a5fa', // blue-400
    [Mood.Sad]: '#71717a', // zinc-500
    [Mood.Angry]: '#ef4444', // red-500
};

const MoodTracker: React.FC<{ data: JournalData }> = ({ data }) => {
    const moodData = useMemo(() => {
        const moodCounts = Object.values(Mood).reduce((acc, mood) => {
            acc[mood] = 0;
            return acc;
        }, {} as Record<Mood, number>);

        // FIX: Explicitly type 'entry' as 'DailyEntry' to fix property access errors.
        Object.values(data.entries).forEach((entry: DailyEntry) => {
            if (entry.mood) {
                moodCounts[entry.mood]++;
            }
        });

        return Object.entries(moodCounts).map(([name, count]) => ({ name, 'عدد الأيام': count }));
    }, [data]);

    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-slate-600 mb-4">تتبع المزاج</h2>
            <div style={{ width: '100%', height: 300 }}>
                 <ResponsiveContainer>
                    <BarChart data={moodData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={40} />
                        <Tooltip />
                        <Bar dataKey="عدد الأيام" fill="#f472b6" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const MonthlyReview: React.FC<{data: JournalData}> = ({data}) => {
    const monthlyStats = useMemo(() => {
        // FIX: Cast Object.values to DailyEntry[] to ensure correct type inference for 'a', 'b', and 'entry'.
        const last30DaysEntries = (Object.values(data.entries) as DailyEntry[])
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 30);
        
        if (last30DaysEntries.length === 0) {
            return {
                habitCompletion: 0,
                bestDay: "لا توجد بيانات",
                focusHabit: "لا توجد بيانات",
            };
        }

        let totalHabits = 0;
        let completedHabits = 0;
        let bestDay = { date: '', score: -1 };
        const habitSuccessCount: {[key: string]: number} = {};

        last30DaysEntries.forEach(entry => {
            const dayTotal = entry.habits.length;
            const dayCompleted = entry.habits.filter(h => h.completed).length;
            
            totalHabits += dayTotal;
            completedHabits += dayCompleted;

            if (dayTotal > 0 && (dayCompleted / dayTotal) > bestDay.score) {
                bestDay = { date: entry.date, score: dayCompleted / dayTotal };
            }

            entry.habits.forEach(habit => {
                if(!habitSuccessCount[habit.name]) habitSuccessCount[habit.name] = 0;
                if(habit.completed) habitSuccessCount[habit.name]++;
            });
        });

        const habitCompletion = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;
        
        const sortedHabits = Object.entries(habitSuccessCount).sort((a, b) => a[1] - b[1]);
        const focusHabit = sortedHabits.length > 0 ? sortedHabits[0][0] : "لا توجد بيانات";


        return {
            habitCompletion,
            bestDay: bestDay.date ? new Date(bestDay.date).toLocaleDateString('ar-EG', { month: 'long', day: 'numeric' }) : "لا توجد بيانات",
            focusHabit
        };

    }, [data]);

    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-lg font-semibold text-slate-600">حصاد الشهر</h2>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <span className="font-medium text-slate-700">نسبة إنجاز العادات</span>
                <span className="font-bold text-pink-500 text-lg">{monthlyStats.habitCompletion}%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <span className="font-medium text-slate-700">أفضل يوم التزام</span>
                <span className="font-bold text-slate-700">{monthlyStats.bestDay}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
                <p className="font-medium text-slate-700 mb-2">عادة للتركيز عليها</p>
                <p className="font-bold text-slate-700">{monthlyStats.focusHabit}</p>
            </div>
             <div className="p-3">
                <label className="font-medium text-slate-700 mb-2 block">ماذا تعلمت هذا الشهر؟</label>
                <textarea className="w-full p-2 border border-slate-200 rounded-lg focus:ring-pink-400 focus:border-pink-400" rows={4}></textarea>
             </div>
        </div>
    );
};

const StatsScreen: React.FC<{ data: JournalData | null }> = ({ data }) => {
    if (!data) return <div className="p-4 text-center">جاري التحميل...</div>;

    return (
        <div className="p-4 md:p-6 space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">الإحصائيات والتقارير</h1>
            <MoodTracker data={data} />
            <MonthlyReview data={data} />
        </div>
    );
};

export default StatsScreen;
