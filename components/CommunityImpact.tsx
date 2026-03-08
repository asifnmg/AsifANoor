
import React from 'react';

const ImpactCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="relative p-6 bg-white rounded-xl shadow-md">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-brand-green text-white">
                {icon}
            </span>
        </div>
        <div className="mt-8 text-center">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 text-gray-600">{description}</p>
        </div>
    </div>
);

const CommunityImpact: React.FC = () => {
    return (
        <section id="impact" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">Action with Purpose</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Social Work & Community Impact
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        Believing that progress must be shared, my work extends beyond boardrooms to directly uplift communities through targeted initiatives.
                    </p>
                </div>
                <div className="mt-16 grid gap-y-12 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
                    <ImpactCard 
                        title="Agricultural Advancement" 
                        description="Championing the farmers of Chuadanga by importing and distributing high-quality organic fertilizers and micronutrient products to boost yield and soil health."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                    />
                    <ImpactCard 
                        title="Healthcare Accessibility" 
                        description="Establishing the Noor Mohammad Memorial Pvt. Hospital to provide affordable, quality healthcare services, ensuring the wellbeing of local families."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                    />
                    <ImpactCard 
                        title="Employment Generation" 
                        description="Creating thousands of direct and indirect jobs across various sectors, from technology to agriculture, empowering individuals and strengthening the local economy."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                    />
                </div>
            </div>
        </section>
    );
};

export default CommunityImpact;
