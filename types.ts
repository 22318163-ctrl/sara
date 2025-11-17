
export enum Mood {
    Pleased = '🙂',
    Neutral = '😐',
    Sad = '😓',
    Angry = '😠',
    Happy = '😍',
}

export interface Habit {
    id: string;
    name: string;
    icon: string;
    completed: boolean;
}

export interface Task {
    id: string;
    text: string;
    completed: boolean;
}

export interface MealItem {
    text: string;
    image?: string; // base64 string
}

export interface Meals {
    breakfast: MealItem;
    lunch: MealItem;
    dinner: MealItem;
}

export interface DailyEntry {
    date: string; // YYYY-MM-DD
    mood?: Mood;
    habits: Habit[];
    tasks: Task[];
    meals: Meals;
    waterIntake: number;
    notes: string;
    quote: string;
}

export interface UserHabit {
    id: string;
    name: string;
    icon: string;
}

export interface JournalData {
    entries: { [date: string]: DailyEntry };
    mySpaceContent: string;
    userHabits: UserHabit[];
}

export type View = 'home' | 'habits' | 'journal' | 'stats' | 'myspace';
