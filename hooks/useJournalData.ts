import { useState, useEffect, useCallback } from 'react';
// FIX: Imported the 'Meals' type to resolve a type error.
import { JournalData, DailyEntry, Habit, Task, Mood, UserHabit, MealItem, Meals } from '../types';
import { DEFAULT_HABITS } from '../constants';

const JOURNAL_DATA_KEY = '90DayJournalData';

const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const createInitialJournalData = (): JournalData => {
    const data: JournalData = {
        entries: {},
        mySpaceContent: '',
        userHabits: DEFAULT_HABITS,
    };
    const startDate = new Date();
    for (let i = 0; i < 90; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        data.entries[dateString] = createEmptyDailyEntry(dateString, data.userHabits);
    }
    return data;
};

const createEmptyDailyEntry = (date: string, userHabits: UserHabit[]): DailyEntry => {
    return {
        date,
        habits: userHabits.map(h => ({ ...h, completed: false })),
        tasks: [
            { id: 't1', text: 'المهمة الرئيسية الأولى', completed: false },
            { id: 't2', text: 'المهمة الرئيسية الثانية', completed: false },
            { id: 't3', text: 'المهمة الرئيسية الثالثة', completed: false },
        ],
        meals: {
            breakfast: { text: '' },
            lunch: { text: '' },
            dinner: { text: '' },
        },
        waterIntake: 0,
        notes: '',
        quote: '',
    };
};


export const useJournalData = () => {
    const [journalData, setJournalData] = useState<JournalData | null>(null);
    const [todayDate] = useState(getTodayDateString());

    useEffect(() => {
        try {
            const storedData = localStorage.getItem(JOURNAL_DATA_KEY);
            if (storedData) {
                const parsedData: JournalData = JSON.parse(storedData);
                // Ensure today's entry exists if the data is old
                if (!parsedData.entries[todayDate]) {
                    parsedData.entries[todayDate] = createEmptyDailyEntry(todayDate, parsedData.userHabits);
                }
                 // Ensure all default habits are present in today's entry
                const todayHabitIds = new Set(parsedData.entries[todayDate].habits.map(h => h.id));
                const missingHabits = parsedData.userHabits.filter(uh => !todayHabitIds.has(uh.id));
                if(missingHabits.length > 0){
                    parsedData.entries[todayDate].habits.push(...missingHabits.map(h => ({...h, completed: false})));
                }

                setJournalData(parsedData);
            } else {
                setJournalData(createInitialJournalData());
            }
        } catch (error) {
            console.error("Failed to load or initialize journal data:", error);
            setJournalData(createInitialJournalData());
        }
    }, [todayDate]);

    useEffect(() => {
        if (journalData) {
            try {
                localStorage.setItem(JOURNAL_DATA_KEY, JSON.stringify(journalData));
            } catch (error) {
                console.error("Failed to save journal data:", error);
            }
        }
    }, [journalData]);
    
    const updateJournalData = useCallback((updater: (prev: JournalData) => JournalData) => {
        setJournalData(prevData => {
            if (!prevData) return null;
            return updater(prevData);
        });
    }, []);

    const updateTodayEntry = useCallback((updater: (prev: DailyEntry) => DailyEntry) => {
        updateJournalData(prev => {
            const newEntries = { ...prev.entries, [todayDate]: updater(prev.entries[todayDate]) };
            return { ...prev, entries: newEntries };
        });
    }, [todayDate, updateJournalData]);

    const setMood = useCallback((mood: Mood) => {
        updateTodayEntry(prev => ({ ...prev, mood }));
    }, [updateTodayEntry]);
    
    const setQuote = useCallback((quote: string) => {
        updateTodayEntry(prev => ({ ...prev, quote }));
    }, [updateTodayEntry]);

    const toggleHabit = useCallback((habitId: string) => {
        updateTodayEntry(prev => ({
            ...prev,
            habits: prev.habits.map(h => h.id === habitId ? { ...h, completed: !h.completed } : h),
        }));
    }, [updateTodayEntry]);
    
    const addHabit = useCallback((name: string, icon: string) => {
        updateJournalData(prev => {
            const newHabit: UserHabit = { id: `h${Date.now()}`, name, icon };
            const updatedUserHabits = [...prev.userHabits, newHabit];
            const updatedEntries = { ...prev.entries };
            // Add new habit to today's entry
            if (updatedEntries[todayDate]) {
                updatedEntries[todayDate].habits.push({ ...newHabit, completed: false });
            }
            return { ...prev, userHabits: updatedUserHabits, entries: updatedEntries };
        });
    }, [updateJournalData, todayDate]);

    const toggleTask = useCallback((taskId: string) => {
        updateTodayEntry(prev => ({
            ...prev,
            tasks: prev.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t),
        }));
    }, [updateTodayEntry]);

    const updateTaskText = useCallback((taskId: string, text: string) => {
       updateTodayEntry(prev => ({
           ...prev,
           tasks: prev.tasks.map(t => t.id === taskId ? { ...t, text } : t)
       }));
    }, [updateTodayEntry]);

    const incrementWater = useCallback(() => {
        updateTodayEntry(prev => ({ ...prev, waterIntake: prev.waterIntake + 1 }));
    }, [updateTodayEntry]);
    
    const decrementWater = useCallback(() => {
        updateTodayEntry(prev => ({ ...prev, waterIntake: Math.max(0, prev.waterIntake - 1) }));
    }, [updateTodayEntry]);
    
    const updateMeal = useCallback((mealType: keyof Meals, mealItem: MealItem) => {
        updateTodayEntry(prev => ({
            ...prev,
            meals: {
                ...prev.meals,
                [mealType]: mealItem
            }
        }));
    }, [updateTodayEntry]);
    
    const updateNotes = useCallback((notes: string) => {
        updateTodayEntry(prev => ({...prev, notes}));
    }, [updateTodayEntry]);

    const updateMySpace = useCallback((content: string) => {
        updateJournalData(prev => ({ ...prev, mySpaceContent: content }));
    }, [updateJournalData]);


    const todayEntry = journalData?.entries[todayDate] ?? null;

    return {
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
    };
};
