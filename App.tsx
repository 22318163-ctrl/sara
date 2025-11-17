
import React, { useState } from 'react';
import { View } from './types';
import { useJournalData } from './hooks/useJournalData';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import HabitsScreen from './screens/HabitsScreen';
import JournalScreen from './screens/JournalScreen';
import StatsScreen from './screens/StatsScreen';
import MySpaceScreen from './screens/MySpaceScreen';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<View>('home');
    const {
        journalData,
        todayEntry,
        setMood,
        toggleHabit,
        addHabit,
        toggleTask,
        updateTaskText,
        incrementWater,
        decrementWater,
        updateMeal,
        updateNotes,
        updateMySpace,
        setQuote,
    } = useJournalData();

    const renderContent = () => {
        if (!journalData) {
            return <div className="flex items-center justify-center h-screen"><p>جاري تهيئة دفتر يومياتك...</p></div>;
        }

        switch (activeView) {
            case 'home':
                return <HomeScreen 
                    data={todayEntry} 
                    onSetMood={setMood}
                    onToggleTask={toggleTask}
                    onIncrementWater={incrementWater}
                />;
            case 'habits':
                return <HabitsScreen 
                    habits={todayEntry?.habits || []}
                    userHabits={journalData.userHabits}
                    onToggleHabit={toggleHabit}
                    onAddHabit={addHabit}
                />;
            case 'journal':
                 return <JournalScreen 
                    data={todayEntry}
                    onSetMood={setMood}
                    onUpdateTaskText={updateTaskText}
                    onToggleTask={toggleTask}
                    onIncrementWater={incrementWater}
                    onDecrementWater={decrementWater}
                    onUpdateMeal={updateMeal}
                    onUpdateNotes={updateNotes}
                    onSetQuote={setQuote}
                 />;
            case 'stats':
                return <StatsScreen data={journalData} />;
            case 'myspace':
                return <MySpaceScreen 
                    content={journalData.mySpaceContent}
                    onUpdate={updateMySpace}
                />;
            default:
                return <HomeScreen 
                    data={todayEntry} 
                    onSetMood={setMood}
                    onToggleTask={toggleTask}
                    onIncrementWater={incrementWater}
                 />;
        }
    };

    return (
        <div className="min-h-screen bg-stone-50 text-slate-800">
            <main className="pb-20">
                {renderContent()}
            </main>
            <BottomNav activeView={activeView} setActiveView={setActiveView} />
        </div>
    );
};

export default App;
