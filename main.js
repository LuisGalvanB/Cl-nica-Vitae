/**
 * main.js — Clínica Vitae
 * Handles all interactive behaviour, data rendering, animations
 */

'use strict';

/* ============================================================
   DATA (mirrored from data.json for standalone HTML usage)
============================================================ */
const ESPECIALIDADES = [
  { icon: '❤️', title: 'Cardiología', desc: 'Diagnóstico y tratamiento de enfermedades del corazón con equipos de última generación.' },
  { icon: '🧠', title: 'Neurología', desc: 'Atención especializada en trastornos del sistema nervioso central y periférico.' },
  { icon: '🩺', title: 'Medicina Interna', desc: 'Evaluación integral del adulto, manejo de enfermedades crónicas y agudas.' },
  { icon: '👶', title: 'Pediatría', desc: 'Cuidado médico completo para niños desde el nacimiento hasta la adolescencia.' },
  { icon: '🦴', title: 'Ortopedia', desc: 'Tratamiento de lesiones y enfermedades del sistema músculo-esquelético.' },
  { icon: '🔬', title: 'Dermatología', desc: 'Diagnóstico y tratamiento de afecciones de piel, cabello y uñas.' },
];

const DOCTORES = [
  { name: 'Dra. Ana Gómez',      specialty: 'Cardiología',        exp: '18 años de experiencia', emoji: '👩‍⚕️' },
  { name: 'Dr. Carlos Herrera',  specialty: 'Neurología',         exp: '22 años de experiencia', emoji: '👨‍⚕️' },
  { name: 'Dra. Luisa Martínez', specialty: 'Medicina Interna',   exp: '14 años de experiencia', emoji: '👩‍⚕️' },
  { name: 'Dr. Andrés Torres',   specialty: 'Pediatría',          exp: '10 años de experiencia', emoji: '👨‍⚕️' },
];

const TECNOLOGIAS = [
  { title: 'Resonancia Magnética 3T',       desc: 'Imágenes de alta resolución para diagnóstico preciso.' },
  { title: 'Tomografía Computarizada 128',  desc: 'TC multicorte de última generación.' },
  { title: 'Ecocardiografía 4D',            desc: 'Visualización cardíaca tridimensional en tiempo real.' },
  { title: 'Laboratorio Automatizado',      desc: 'Resultados en menos de 4 horas con máxima precisión.' },
  { title: 'Cirugía Laparoscópica',         desc: 'Mínima invasión, recuperación rápida.' },
  { title: 'Telemedicina 24/7',             desc: 'Consultas virtuales con todos nuestros especialistas.' },
];

const TESTIMONIOS = [
  { stars: 5, text: 'Excelente atención desde el primer momento. Los médicos son muy profesionales y el personal muy amable. Me sentí en muy buenas manos.', name: 'María P.', role: 'Paciente — Cardiología' },
  { stars: 5, text: 'La tecnología que tienen es impresionante. Mi diagnóstico fue rápido y preciso. Totalmente recomendado para toda la familia.', name: 'Jhon R.', role: 'Paciente — Neurología' },
  { stars: 5, text: 'Llevé a mis hijos a pediatría y quedé encantada. El Dr. Torres es increíble con los niños, muy paciente y empático.', name: 'Carolina V.', role: 'Paciente — Pediatría' },
];

/* ============================================================
   NAVBAR: scroll effect + mobile toggle
============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });

  // Close on nav link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => document.body.classList.remove('nav-open'));
  });
})();

/* ============================================================
   INTERSECTION OBSERVER: reveal on scroll
============================================================ */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.spec-card, .doctor-card, .tech-item, .testimonial-card')
    .forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
})();

/* ============================================================
   COUNTER ANIMATION
============================================================ */
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(ease * target).toLocaleString('es-CO') + '+';
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

(function initCounters() {
  const el = document.getElementById('countPacientes');
  if (!el) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      animateCounter(el, 85000);
      observer.disconnect();
    }
  }, { threshold: 0.5 });
  observer.observe(el);
})();

/* ============================================================
   RENDER: Especialidades
============================================================ */
(function renderEspecialidades() {
  const grid = document.getElementById('especialidadesGrid');
  if (!grid) return;
  grid.innerHTML = ESPECIALIDADES.map(({ icon, title, desc }) => `
    <article class="spec-card reveal">
      <span class="spec-icon" aria-hidden="true">${icon}</span>
      <h3>${title}</h3>
      <p>${desc}</p>
    </article>
  `).join('');
})();

/* ============================================================
   RENDER: Doctores
============================================================ */
(function renderDoctores() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;
  grid.innerHTML = DOCTORES.map(({ name, specialty, exp, emoji }) => `
    <article class="doctor-card reveal">
      <div class="doctor-avatar" aria-hidden="true">${emoji}</div>
      <h3>${name}</h3>
      <p class="specialty">${specialty}</p>
      <p class="exp">${exp}</p>
    </article>
  `).join('');
})();

/* ============================================================
   RENDER: Tecnología
============================================================ */
(function renderTecnologia() {
  const list = document.getElementById('techList');
  if (!list) return;
  list.innerHTML = TECNOLOGIAS.map(({ title, desc }, i) => `
    <div class="tech-item reveal">
      <span class="tech-num">${String(i + 1).padStart(2, '0')}</span>
      <div>
        <h4>${title}</h4>
        <p>${desc}</p>
      </div>
    </div>
  `).join('');
})();

/* ============================================================
   RENDER: Testimonios
============================================================ */
(function renderTestimonios() {
  const track = document.getElementById('testimonialsTrack');
  if (!track) return;
  track.innerHTML = TESTIMONIOS.map(({ stars, text, name, role }) => `
    <article class="testimonial-card reveal">
      <div class="test-stars">${'★'.repeat(stars)}</div>
      <p class="test-text">${text}</p>
      <div class="test-author">
        <strong>${name}</strong>
        <span>${role}</span>
      </div>
    </article>
  `).join('');
})();

/* ============================================================
   FORM: Cita agendamiento
============================================================ */
(function initForm() {
  const btn     = document.getElementById('submitCita');
  const success = document.getElementById('formSuccess');
  if (!btn) return;

  // Set min date to today
  const dateInput = document.getElementById('fechaInput');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  btn.addEventListener('click', () => {
    const nombre      = document.getElementById('nombreInput')?.value.trim();
    const email       = document.getElementById('emailInput')?.value.trim();
    const especialidad = document.getElementById('especialidadSelect')?.value;
    const fecha       = document.getElementById('fechaInput')?.value;

    // Basic validation
    if (!nombre || !email || !especialidad || !fecha) {
      shakeElement(btn);
      return;
    }
    if (!isValidEmail(email)) {
      shakeElement(document.getElementById('emailInput'));
      return;
    }

    // Simulate submission
    btn.textContent = 'Agendando...';
    btn.disabled = true;

    setTimeout(() => {
      btn.style.display = 'none';
      success.style.display = 'block';
      console.info('[Clínica Vitae] Cita agendada:', { nombre, email, especialidad, fecha });
    }, 1200);
  });
})();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeElement(el) {
  if (!el) return;
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake .4s ease';
  el.addEventListener('animationend', () => el.style.animation = '', { once: true });
}

/* Inject shake keyframes */
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100%{ transform: translateX(0); }
    25%    { transform: translateX(-6px); }
    75%    { transform: translateX(6px); }
  }
`;
document.head.appendChild(style);

/* ============================================================
   ACTIVE NAV LINK on scroll
============================================================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        active?.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ============================================================
   PAGE LOAD FADE IN
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  // Re-run reveal observer after dynamic content renders
  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 100);
});

console.info('%c✦ Clínica Vitae', 'color:#1a7f64;font-size:16px;font-weight:bold;');
console.info('%cSitio web desarrollado con estándares modernos.', 'color:#6b7280');
