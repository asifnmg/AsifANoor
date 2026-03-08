
import React, { useState, useRef } from 'react';
import { GalleryImage } from '../types';

interface GalleryProps {
    images: GalleryImage[];
    onUpload: (files: FileList) => void;
    onDelete: (id: number) => void;
}

const categories = ['All', 'Speeches', 'Events', 'Field Visits', 'Meetings'];

const Gallery: React.FC<GalleryProps> = ({ images, onUpload, onDelete }) => {
    const [activeFilter, setActiveFilter] = useState('All');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const filteredImages = activeFilter === 'All'
        ? images
        : images.filter(image => image.category === activeFilter);
    
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            onUpload(files);
        }
    };


    return (
        <section id="gallery" className="py-20 bg-neutral-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-brand-gold uppercase tracking-wider">Moments of Engagement</h2>
                    <p className="mt-2 text-3xl font-serif font-extrabold text-brand-green tracking-tight sm:text-4xl">
                        Media & Gallery
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        A glimpse into my journey of connecting with people, sharing ideas, and working on the ground.
                    </p>
                </div>

                <div className="mt-8 flex justify-center">
                     <input
                        type="file"
                        multiple
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                    />
                    <button
                        onClick={handleUploadClick}
                        className="px-6 py-2 bg-brand-green text-white font-medium rounded-full shadow hover:bg-opacity-90 transition-colors"
                    >
                        Upload Images
                    </button>
                </div>

                <div className="mt-8 flex justify-center flex-wrap gap-2 sm:gap-4">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 py-2 text-sm sm:text-base font-medium rounded-full transition-colors ${
                                activeFilter === category
                                    ? 'bg-brand-green text-white shadow'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {filteredImages.map((image) => (
                        <div key={image.id} className="group relative aspect-w-3 aspect-h-2 rounded-lg overflow-hidden shadow-lg">
                            <img 
                                src={image.src} 
                                alt={image.alt} 
                                className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            />
                            <button
                                onClick={() => onDelete(image.id)}
                                className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none"
                                aria-label="Delete image"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
