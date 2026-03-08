
import React from 'react';

const Footer: React.FC = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-brand-green">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-base text-gray-300">
                        &copy; {new Date().getFullYear()} Md. Asif Al Noor. All rights reserved.
                    </p>
                    <div className="mt-4 sm:mt-0">
                        <button onClick={scrollToTop} className="text-gray-300 hover:text-white transition-colors">
                            Back to Top &uarr;
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
