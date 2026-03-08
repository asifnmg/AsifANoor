
import React from 'react';

const Values: React.FC = () => {
    return (
        <section id="values" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">Guiding Principles</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Values & Philosophy
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900">Ethical Business</h3>
                        <p className="mt-2 text-gray-600">Profitability must go hand-in-hand with integrity and social responsibility.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900">Sustainable Development</h3>
                        <p className="mt-2 text-gray-600">Building a future where economic growth does not compromise our environment or heritage.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900">Empowerment Through Education</h3>
                        <p className="mt-2 text-gray-600">Education is the single most powerful tool for unlocking human potential and national progress.</p>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <blockquote className="text-2xl font-serif italic text-brand-green">
                        “True success is not measured by personal wealth, but by the positive change we create for society.”
                    </blockquote>
                </div>
            </div>
        </section>
    );
};

export default Values;
