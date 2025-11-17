
import React from 'react';
import { Mood } from '../types';

interface MoodSelectorProps {
    selectedMood?: Mood;
    onSelectMood: (mood: Mood) => void;
}

const moods = [Mood.Happy, Mood.Pleased, Mood.Neutral, Mood.Sad, Mood.Angry];

const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onSelectMood }) => {
    return (
        <div className="flex justify-around items-center p-4 bg-white rounded-2xl shadow-sm">
            {moods.map(mood => (
                <button
                    key={mood}
                    onClick={() => onSelectMood(mood)}
                    className={`text-4xl transition-transform duration-200 ${selectedMood === mood ? 'transform scale-125' : 'opacity-50 hover:opacity-100'}`}
                >
                    {mood}
                </button>
            ))}
        </div>
    );
};

export default MoodSelector;
