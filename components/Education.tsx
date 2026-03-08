
import React from 'react';
import { EducationItem } from '../types';

const educationData: EducationItem[] = [
    { degree: 'MBA in Accounting', institution: 'BRAC University', period: '2010–2012', result: 'CGPA 3.44' },
    { degree: 'BBA in Accounting & Finance', institution: 'North South University', period: '2004–2009', result: 'CGPA 3.06' },
    { degree: 'HSC (Science)', institution: 'Adamjee Cantonment College', period: '', result: 'GPA 4.20' },
    { degree: 'SSC (Science)', institution: 'Alamdanga Pilot High School', period: '', result: 'GPA 3.88' },
];

const TimelineItem: React.FC<{ item: EducationItem; isLeft: boolean }> = ({ item, isLeft }) => (
    <div className="mb-8 flex justify-between items-center w-full" style={{ flexDirection: isLeft ? 'row-reverse' : 'row' }}>
        <div className="order-1 w-5/12"></div>
        <div className="z-20 flex items-center order-1 bg-brand-green shadow-xl w-8 h-8 rounded-full">
            <h1 className="mx-auto font-semibold text-lg text-white"></h1>
        </div>
        <div className="order-1 bg-white rounded-lg shadow-xl w-5/12 px-6 py-4">
            <h3 className="mb-2 font-bold text-gray-800 text-lg">{item.degree}</h3>
            <p className="text-sm leading-snug tracking-wide text-gray-600 font-medium">{item.institution}</p>
            <p className="text-sm text-gray-500">{item.period}</p>
            <p className="text-sm font-semibold text-brand-green mt-1">{item.result}</p>
        </div>
    </div>
);


const Education: React.FC = () => {
    return (
        <section id="education" className="py-20 bg-neutral-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">Foundation of Knowledge</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Educational Background
                    </p>
                </div>
                <div className="relative wrap overflow-hidden p-10 h-full">
                    <div className="border-2-2 absolute border-opacity-20 border-gray-700 h-full border" style={{ left: '50%' }}></div>
                    {educationData.map((item, index) => (
                        <TimelineItem key={index} item={item} isLeft={index % 2 !== 0} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
