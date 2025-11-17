
import React from 'react';

const MySpaceScreen: React.FC<{ content: string, onUpdate: (content: string) => void }> = ({ content, onUpdate }) => {
    return (
        <div className="p-4 md:p-6 h-full flex flex-col">
            <h1 className="text-3xl font-bold text-slate-800 mb-4">مساحتي الخاصة</h1>
            <p className="text-slate-500 mb-6">هنا يمكنك الكتابة بحرية عن أفكارك، أحلامك، وخططك. هذه مساحتك الآمنة للتعبير.</p>
            
            <div className="flex-grow bg-white rounded-2xl shadow-inner p-2">
                 <textarea
                    value={content}
                    onChange={(e) => onUpdate(e.target.value)}
                    placeholder="ابدأ الكتابة هنا..."
                    className="w-full h-full p-6 bg-stone-50 rounded-lg border-none focus:ring-0 text-slate-700 leading-relaxed resize-none"
                    style={{
                        lineHeight: '2.5rem',
                        backgroundImage: 'linear-gradient(to bottom, transparent 2.4rem, #e5e7eb 2.4rem)',
                        backgroundSize: '100% 2.5rem'
                    }}
                />
            </div>
        </div>
    );
};

export default MySpaceScreen;
