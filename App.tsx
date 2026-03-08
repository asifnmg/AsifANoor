
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Leadership from './components/Leadership';
import PoliticalVision from './components/PoliticalVision';
import CommunityImpact from './components/CommunityImpact';
import Achievements from './components/Achievements';
import Values from './components/Values';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { GalleryImage } from './types';

const initialGalleryImages: GalleryImage[] = [
    { id: 1, src: 'https://picsum.photos/600/400?random=10', alt: 'Speech at a local event', category: 'Speeches' },
    { id: 2, src: 'https://picsum.photos/600/400?random=11', alt: 'Meeting with farmers', category: 'Field Visits' },
    { id: 3, src: 'https://picsum.photos/600/400?random=12', alt: 'Field visit in Chuadanga', category: 'Field Visits' },
    { id: 4, src: 'https://picsum.photos/600/400?random=13', alt: 'Business conference', category: 'Events' },
    { id: 5, src: 'https://picsum.photos/600/400?random=14', alt: 'Community engagement program', category: 'Events' },
    { id: 6, src: 'https://picsum.photos/600/400?random=15', alt: 'Policy discussion meeting', category: 'Meetings' },
    { id: 7, src: 'https://picsum.photos/600/400?random=16', alt: 'Addressing the media', category: 'Speeches' },
    { id: 8, src: 'https://picsum.photos/600/400?random=17', alt: 'Formal meeting with stakeholders', category: 'Meetings' },
];

const defaultProfilePic = "https://picsum.photos/256/256?random=1";

const App: React.FC = () => {
  const [profilePicture, setProfilePicture] = useState<string>(() => {
    const saved = localStorage.getItem('profilePicture');
    return saved || defaultProfilePic;
  });

  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(() => {
    const saved = localStorage.getItem('galleryImages');
    return saved ? JSON.parse(saved) : initialGalleryImages;
  });

  useEffect(() => {
    localStorage.setItem('profilePicture', profilePicture);
  }, [profilePicture]);

  useEffect(() => {
    localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
  }, [galleryImages]);

  const handleProfilePictureUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePicture(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleProfilePictureDelete = () => {
    setProfilePicture(defaultProfilePic);
  };

  const handleGalleryImageUpload = (files: FileList) => {
    const newImages: GalleryImage[] = [];
    const categories: GalleryImage['category'][] = ['Speeches', 'Events', 'Field Visits', 'Meetings'];
    
    Array.from(files).forEach((file, index) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newImages.push({
          id: Date.now() + index,
          src: reader.result as string,
          alt: file.name,
          // Assign a random category for demo purposes
          category: categories[Math.floor(Math.random() * categories.length)],
        });

        if (newImages.length === files.length) {
          setGalleryImages(prev => [...prev, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleGalleryImageDelete = (id: number) => {
    setGalleryImages(prev => prev.filter(image => image.id !== id));
  };


  return (
    <div className="bg-neutral-light">
      <Header />
      <main>
        <Hero />
        <About 
          profilePicture={profilePicture} 
          onUpload={handleProfilePictureUpload} 
          onDelete={handleProfilePictureDelete} 
        />
        <Education />
        <Leadership />
        <PoliticalVision />
        <CommunityImpact />
        <Achievements />
        <Values />
        <Gallery 
          images={galleryImages}
          onUpload={handleGalleryImageUpload}
          onDelete={handleGalleryImageDelete}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
