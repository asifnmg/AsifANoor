
// FIX: Import React to use React.ReactNode type.
import React from 'react';

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  result: string;
}

export interface LeadershipRole {
  role: string;
  company: string;
  focus: string[];
  icon: React.ReactNode;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: 'Speeches' | 'Events' | 'Field Visits' | 'Meetings';
}
