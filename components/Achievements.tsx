
import React from 'react';

const Achievements: React.FC = () => {
    return (
        <section id="achievements" className="bg-brand-green text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-serif font-extrabold tracking-tight sm:text-4xl">
                        Recognition & Achievements
                    </h2>
                </div>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
                    <div className="p-6 bg-white/10 rounded-lg">
                        <h3 className="text-xl font-semibold text-brand-gold">Honored by DC of Chuadanga</h3>
                        <p className="mt-2 text-gray-200">Recognized twice for significant contributions to local community development and business excellence.</p>
                    </div>
                    <div className="p-6 bg-white/10 rounded-lg">
                        <h3 className="text-xl font-semibold text-brand-gold">Highest Income Tax Payer – 2022</h3>
                        <p className="mt-2 text-gray-200">Awarded by the Government of Bangladesh for demonstrating exemplary financial integrity and contributing to the national exchequer.</p>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/20 pt-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <blockquote className="text-xl italic text-gray-100">
                            “Md. Asif Al Noor's dedication to ethical business and community upliftment is exemplary. His leadership has not only fostered economic growth in Chuadanga but has also inspired a new generation of socially responsible entrepreneurs.”
                        </blockquote>
                        <cite className="mt-4 block not-italic">
                            <span className="font-semibold text-white">President, Chuadanga Chamber of Commerce</span>
                            <span className="block text-gray-300">Local Business Authority</span>
                        </cite>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
