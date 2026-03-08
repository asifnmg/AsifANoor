
import React from 'react';

const VisionPoint: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-xl font-semibold text-brand-green mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{children}</p>
    </div>
);

const PoliticalVision: React.FC = () => {
    return (
        <section id="vision" className="py-20 bg-neutral-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">A Blueprint for Progress</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Political Journey & Ideology
                    </p>
                </div>
                <div className="mt-12 grid md:grid-cols-2 gap-10">
                    <div className="space-y-8">
                        <VisionPoint title="Independent Thinking, Aligned Values">
                            Inspired by the legacy of my late father, a dedicated BNP leader, I align with the party's core tenets. However, my approach is that of an independent thinker, prioritizing national interest and local needs above rigid doctrine.
                        </VisionPoint>
                        <VisionPoint title="Focus on Foundational Pillars">
                            My political vision is centered on the real issues affecting our people: empowering our farmers, fostering robust local development, ensuring universal access to quality education and healthcare, and waging an uncompromising war against corruption.
                        </VisionPoint>
                    </div>
                    <div className="space-y-8">
                         <VisionPoint title="Logic Over Slogans">
                            I am committed to a political discourse based on logic, data, and tangible solutions. 'Poster politics' and empty rhetoric have no place in my vision. It's time to speak the local language, address real-world challenges, and deliver on our promises.
                        </VisionPoint>
                        <VisionPoint title="A New Generation of Leadership">
                            We must move beyond personality-driven politics and build an institution-based system that is transparent, accountable, and resilient. My aim is to contribute to this shift, fostering a culture of service and integrity.
                        </VisionPoint>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PoliticalVision;
