// components/AppointmentForm.tsx — Clínica Vitae
// Controlled form component for booking appointments

import React, { useState, useCallback } from 'react';
import type { AppointmentFormProps, AppointmentFormData } from '../types';

const INITIAL_STATE: AppointmentFormData = {
  fullName:      '',
  email:         '',
  phone:         '',
  specialtyId:   '',
  preferredDate: '',
  preferredTime: '',
  notes:         '',
};

type FormErrors = Partial<Record<keyof AppointmentFormData, string>>;

// ── Validation ────────────────────────────────────────────────────────────────

function validate(data: AppointmentFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim())
    errors.fullName = 'El nombre es requerido.';

  if (!data.email.trim())
    errors.email = 'El correo es requerido.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Ingresa un correo válido.';

  if (!data.phone.trim())
    errors.phone = 'El teléfono es requerido.';
  else if (!/^[+\d\s\-()]{7,15}$/.test(data.phone))
    errors.phone = 'Ingresa un teléfono válido.';

  if (!data.specialtyId)
    errors.specialtyId = 'Selecciona una especialidad.';

  if (!data.preferredDate)
    errors.preferredDate = 'Selecciona una fecha.';
  else {
    const selected = new Date(data.preferredDate);
    const today    = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today)
      errors.preferredDate = 'La fecha debe ser futura.';
  }

  return errors;
}

// ── Component ─────────────────────────────────────────────────────────────────

const AppointmentForm: React.FC<AppointmentFormProps> = ({ specialties, onSuccess }) => {
  const [formData, setFormData] = useState<AppointmentFormData>(INITIAL_STATE);
  const [errors,   setErrors]   = useState<FormErrors>({});
  const [status,   setStatus]   = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const today = new Date().toISOString().split('T')[0];

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
      // Clear field error on change
      if (errors[name as keyof AppointmentFormData]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');

    try {
      // Replace with real API call:
      // const response = await fetch(`${process.env.VITE_API_URL}/appointments`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // const result: ApiResponse<Appointment> = await response.json();

      // Simulated delay
      await new Promise(resolve => setTimeout(resolve, 1400));

      const mockAppointment = {
        id: `apt-${Date.now()}`,
        ...formData,
        status: 'pending' as const,
        createdAt: new Date().toISOString(),
      };

      setStatus('success');
      setFormData(INITIAL_STATE);
      onSuccess?.(mockAppointment);

    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="cita" style={{ padding: '100px 0' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem' }}>✅</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', margin: '1rem 0' }}>
            ¡Cita agendada exitosamente!
          </h2>
          <p style={{ color: '#6b7280' }}>Te contactaremos pronto para confirmar tu cita.</p>
          <button
            onClick={() => setStatus('idle')}
            style={{ marginTop: '1.5rem', padding: '.75rem 2rem', borderRadius: '100px',
              background: '#1a7f64', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            Agendar otra cita
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="cita" style={{ padding: '100px 0', background: '#f8f7f4' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div className="cita-wrapper">
          {/* Info */}
          <div className="cita-info">
            <span className="section-tag">Agenda tu cita</span>
            <h2>Empieza hoy tu<br/>camino a la salud</h2>
            <ul className="cita-bullets">
              {['Confirmación inmediata por email', 'Sin tiempos de espera prolongados',
                'Atención personalizada', 'Resultados en línea'].map(item => (
                <li key={item}>✦ {item}</li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="cita-form-wrapper">
            <form className="form-card" onSubmit={handleSubmit} noValidate>
              <h3>Solicitar Cita</h3>

              {[
                { id: 'fullName',  label: 'Nombre completo',      type: 'text',  placeholder: 'Tu nombre completo' },
                { id: 'email',     label: 'Correo electrónico',    type: 'email', placeholder: 'correo@ejemplo.com' },
                { id: 'phone',     label: 'Teléfono',              type: 'tel',   placeholder: '+57 300 000 0000' },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id} className="form-group">
                  <label htmlFor={id}>{label}</label>
                  <input
                    id={id} name={id} type={type}
                    value={formData[id as keyof AppointmentFormData] as string}
                    onChange={handleChange}
                    placeholder={placeholder}
                    style={errors[id as keyof FormErrors] ? { borderColor: '#e53e3e' } : {}}
                  />
                  {errors[id as keyof FormErrors] && (
                    <span style={{ color: '#e53e3e', fontSize: '.75rem' }}>
                      {errors[id as keyof FormErrors]}
                    </span>
                  )}
                </div>
              ))}

              <div className="form-group">
                <label htmlFor="specialtyId">Especialidad</label>
                <select
                  id="specialtyId" name="specialtyId"
                  value={formData.specialtyId}
                  onChange={handleChange}
                  style={errors.specialtyId ? { borderColor: '#e53e3e' } : {}}
                >
                  <option value="">Seleccionar especialidad</option>
                  {specialties.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                {errors.specialtyId && (
                  <span style={{ color: '#e53e3e', fontSize: '.75rem' }}>{errors.specialtyId}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="preferredDate">Fecha preferida</label>
                <input
                  id="preferredDate" name="preferredDate" type="date"
                  min={today}
                  value={formData.preferredDate}
                  onChange={handleChange}
                  style={errors.preferredDate ? { borderColor: '#e53e3e' } : {}}
                />
                {errors.preferredDate && (
                  <span style={{ color: '#e53e3e', fontSize: '.75rem' }}>{errors.preferredDate}</span>
                )}
              </div>

              {status === 'error' && (
                <p style={{ color: '#e53e3e', fontSize: '.875rem', marginBottom: '1rem' }}>
                  Ocurrió un error. Por favor intenta nuevamente.
                </p>
              )}

              <button
                type="submit"
                className="btn-primary full"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Agendando…' : 'Confirmar Cita →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
