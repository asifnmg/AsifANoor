
import React, { useRef } from 'react';

interface AboutProps {
  profilePicture: string;
  onUpload: (file: File) => void;
  onDelete: () => void;
}

const About: React.FC<AboutProps> = ({ profilePicture, onUpload, onDelete }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onUpload(file);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-3 lg:gap-8">
                    <div className="lg:col-span-1 text-center lg:text-left mb-8 lg:mb-0">
                        <div className="relative group w-64 h-64 mx-auto lg:mx-0">
                            <img className="h-64 w-64 rounded-full object-cover shadow-lg" src={profilePicture} alt="Md. Asif Al Noor" />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-full transition-opacity flex items-center justify-center gap-4">
                               <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    accept="image/*"
                                />
                                <button
                                    onClick={handleUploadClick}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-brand-green px-3 py-1 rounded-full text-sm font-medium"
                                >
                                    Upload
                                </button>
                                <button
                                    onClick={onDelete}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                         <h2 className="mt-6 text-3xl font-serif font-bold text-brand-green">About Me</h2>
                         <p className="mt-2 text-lg text-gray-500">A Journey of Responsibility</p>
                    </div>
                    <div className="mt-12 lg:mt-0 lg:col-span-2">
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            Rooted in the rich soil of Alamdanga, Chuadanga, my journey has been shaped by a deep-seated family legacy of public service. From an early age, I was exposed to the complexities of politics, not as a game of power, but as a mechanism for societal change. For 17 years, I chose to be a silent observer, focusing on my education and building businesses from the ground up. This period of reflection was crucial, allowing me to understand the true needs of our communities without the noise of political ambition.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            My return to active engagement is driven not by a desire for a position, but by a profound sense of responsibility. I believe in a governance model that is people-first, where power is constantly questioned and held accountable. My conviction is firm: politics should be a force for unity and progress, never a tool to divide through the misuse of religion or hollow slogans.
                        </p>
                         <blockquote className="border-l-4 border-brand-gold pl-4 italic text-gray-700">
                           "My goal is to build bridges between policy and people, ensuring that development is not just a statistic, but a tangible reality for every citizen in our community and nation."
                        </blockquote>
                        <div className="mt-8">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Entrepreneurship</span>
                                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Public Speaking</span>
                                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Strategic Planning</span>
                                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Community Development</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
