// types.ts — Clínica Vitae
// Shared TypeScript types & interfaces

// ── Core Domain Models ────────────────────────────────────────────────────────

export interface Specialty {
  id: string;
  icon: string;
  name: string;
  description: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: number;   // years
  avatar: string;       // emoji or image URL
  bio?: string;
  email?: string;
}

export interface Testimonial {
  id: number;
  patientName: string;
  role: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;         // ISO date string
}

export interface Technology {
  id: string;
  name: string;
  description: string;
  category: 'imaging' | 'lab' | 'surgical' | 'digital';
}

// ── Appointment Models ────────────────────────────────────────────────────────

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface AppointmentFormData {
  fullName: string;
  email: string;
  phone: string;
  specialtyId: string;
  preferredDate: string;    // ISO date string
  preferredTime?: string;
  notes?: string;
}

export interface Appointment extends AppointmentFormData {
  id: string;
  status: AppointmentStatus;
  createdAt: string;
  doctorId?: number;
}

// ── Config Models ─────────────────────────────────────────────────────────────

export interface ClinicStats {
  patients: number;
  specialists: number;
  yearsActive: number;
}

export interface ClinicContact {
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday?: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface ClinicConfig {
  name: string;
  tagline: string;
  foundedYear: number;
  stats: ClinicStats;
  contact: ClinicContact;
}

// ── API Response Wrappers ─────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  timestamp: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

// ── Component Prop Types ──────────────────────────────────────────────────────

export interface NavbarProps {
  clinicName: string;
  activeSection: string;
}

export interface HeroSectionProps {
  tagline: string;
  stats: ClinicStats;
}

export interface SpecialtiesSectionProps {
  specialties: Specialty[];
}

export interface DoctorsSectionProps {
  doctors: Doctor[];
}

export interface AppointmentFormProps {
  specialties: Specialty[];
  onSuccess?: (appointment: Appointment) => void;
}

export interface ContactSectionProps {
  contact: ClinicContact;
}

export interface FooterProps {
  clinicName: string;
}
