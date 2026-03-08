
import React from 'react';
import { LeadershipRole } from '../types';

const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);
const ChipIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3M5.636 5.636l1.414 1.414m10.05 10.05l1.414 1.414M5.636 18.364l1.414-1.414m10.05-10.05l1.414-1.414" />
    </svg>
);
const HospitalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197" />
        <path d="M12 13a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
);
const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121a5.657 5.657 0 10-8.001-8.001 5.657 5.657 0 008.001 8.001z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L20 20" />
    </svg>
);

const leadershipData: LeadershipRole[] = [
    { role: 'Chairman & CEO', company: 'NM Group', focus: ['Ethical Business', 'Job Creation'], icon: <BriefcaseIcon /> },
    { role: 'Managing Director', company: 'Ranks Soft', focus: ['Technology Adoption', 'Innovation'], icon: <ChipIcon /> },
    { role: 'Founder & CEO', company: 'DevTech BD Ltd', focus: ['Software Solutions', 'Digital Transformation'], icon: <ChipIcon /> },
    { role: 'Founder & CEO', company: 'Ahmad Autos', focus: ['Sustainable Growth', 'Customer Trust'], icon: <BriefcaseIcon /> },
    { role: 'MD/CEO', company: 'Muhammad Enterprise', focus: ['Govt. Contracting', 'Infrastructure Dev.'], icon: <BriefcaseIcon /> },
    { role: 'Managing Director', company: 'Noor Mohammad Memorial Pvt. Hospital', focus: ['Healthcare Access', 'Community Wellbeing'], icon: <HospitalIcon /> },
    { role: 'Govt Authorized Dealer', company: 'BCIC & Agro Business', focus: ['Farmers’ Support', 'Agricultural Growth'], icon: <LeafIcon /> },
];

const LeadershipCard: React.FC<{ item: LeadershipRole }> = ({ item }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1">
        <div className="p-6">
            <div className="flex items-center">
                <div className="flex-shrink-0 bg-brand-green p-3 rounded-md">
                    {item.icon}
                </div>
                <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">{item.role}</h3>
                    <p className="text-md text-gray-600">{item.company}</p>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                    {item.focus.map((f, i) => (
                        <span key={i} className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">{f}</span>
                    ))}
                </div>
            </div>
        </div>
    </div>
);


const Leadership: React.FC = () => {
    return (
        <section id="leadership" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">Driving Growth & Opportunity</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Professional & Business Leadership
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        My entrepreneurial ventures are guided by a commitment to ethical practices, sustainable growth, and creating meaningful employment for our communities.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {leadershipData.map((item, index) => (
                        <LeadershipCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Leadership;
