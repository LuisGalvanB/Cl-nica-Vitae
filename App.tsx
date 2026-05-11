// App.tsx — Clínica Vitae React Entry Point
// Used if integrating into a Next.js / Vite React project

import React, { useEffect, useRef, useState } from 'react';
import HeroSection from './components/HeroSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import DoctorsSection from './components/DoctorsSection';
import AppointmentForm from './components/AppointmentForm';
import ContactSection from './components/ContactSection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { clinicConfig } from './config';
import type { Specialty, Doctor } from './types';

// ── Data ─────────────────────────────────────────────────────────────────────

const specialties: Specialty[] = [
  { id: 'cardiology',      icon: '❤️', name: 'Cardiología',       description: 'Diagnóstico y tratamiento de enfermedades del corazón.' },
  { id: 'neurology',       icon: '🧠', name: 'Neurología',         description: 'Atención de trastornos del sistema nervioso.' },
  { id: 'internal',        icon: '🩺', name: 'Medicina Interna',   description: 'Evaluación integral del paciente adulto.' },
  { id: 'pediatrics',      icon: '👶', name: 'Pediatría',          description: 'Cuidado médico del niño y adolescente.' },
  { id: 'orthopedics',     icon: '🦴', name: 'Ortopedia',          description: 'Sistema músculo-esquelético y rehabilitación.' },
  { id: 'dermatology',     icon: '🔬', name: 'Dermatología',       description: 'Afecciones de piel, cabello y uñas.' },
];

const doctors: Doctor[] = [
  { id: 1, name: 'Dra. Ana Gómez',      specialty: 'Cardiología',      experience: 18, avatar: '👩‍⚕️' },
  { id: 2, name: 'Dr. Carlos Herrera',  specialty: 'Neurología',       experience: 22, avatar: '👨‍⚕️' },
  { id: 3, name: 'Dra. Luisa Martínez', specialty: 'Medicina Interna', experience: 14, avatar: '👩‍⚕️' },
  { id: 4, name: 'Dr. Andrés Torres',   specialty: 'Pediatría',        experience: 10, avatar: '👨‍⚕️' },
];

// ── Root Component ────────────────────────────────────────────────────────────

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const mainRef = useRef<HTMLDivElement>(null);

  // Track active section via scroll
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={mainRef} className="app">
      <Navbar
        clinicName={clinicConfig.name}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          tagline={clinicConfig.tagline}
          stats={clinicConfig.stats}
        />
        <SpecialtiesSection specialties={specialties} />
        <DoctorsSection doctors={doctors} />
        <AppointmentForm specialties={specialties} />
        <ContactSection contact={clinicConfig.contact} />
      </main>

      <Footer clinicName={clinicConfig.name} />
    </div>
  );
};

export default App;
