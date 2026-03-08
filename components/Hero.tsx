
import React from 'react';

const Hero: React.FC = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="home" className="relative bg-white pt-20 pb-12 sm:pt-24 lg:pt-32">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')", opacity: 0.05 }}></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-extrabold text-brand-green tracking-tight">
                    Md. Asif Al Noor
                </h1>
                <p className="mt-4 text-lg sm:text-xl lg:text-2xl text-gray-600 font-medium">
                    Entrepreneur | Political Thinker | Social Worker
                </p>
                <p className="mt-6 max-w-2xl mx-auto text-md sm:text-lg text-gray-500">
                    “Ethical Leadership, People-Centric Development, Sustainable Bangladesh”
                </p>
                <div className="mt-10 flex flex-col sm:flex-row sm:justify-center gap-4">
                    <button
                        onClick={() => scrollToSection('about')}
                        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-green hover:bg-opacity-90 transition-colors"
                    >
                        Know My Journey
                    </button>
                    <button
                        onClick={() => scrollToSection('leadership')}
                        className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-brand-green bg-white hover:bg-gray-50 transition-colors"
                    >
                        Work & Contributions
                    </button>
                    <button
                        onClick={() => scrollToSection('vision')}
                        className="inline-flex sm:hidden lg:inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-brand-green bg-white hover:bg-gray-50 transition-colors"
                    >
                        Political Vision
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
