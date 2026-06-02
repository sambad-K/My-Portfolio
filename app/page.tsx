'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import type { MouseEvent } from 'react';

const navItems = [
  { id: 'summary', title: 'Summary' },
  { id: 'skills', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'education', title: 'Education' },
  { id: 'contact', title: 'Contact' },
];

const skills = [
  'Python',
  'Django',
  'Flask',
  'Django REST Framework',
  'PostgreSQL',
  'MongoDB',
  'JWT / OAuth',
  'OpenCV',
  'MediaPipe',
  'Machine Learning',
];

const projects = [
  {
    title: 'Real-Time Dance Guide System',
    period: 'Aug 2025 – Mar 2026',
    stack: 'Python, Django, DRF, MediaPipe, OpenCV, ST-GCN',
    points: [
      'Delivered a Django backend and DRF API for login, practice, result, profile, and tests.',
      'Scored human pose data with a DTW pipeline using 17 COCO keypoints per frame.',
      'Added local video caching, analytics, and Ollama Gemma LLM feedback for exercise guidance.',
    ],
    url: 'https://github.com/sambad-K/Realtime Dance Guide System',
  },
  {
    title: 'Diet Recommendation Engine',
    period: 'Oct 2024',
    stack: 'Python, Flask, SQLAlchemy, SQLite, K-means, Vanilla JS',
    points: [
      'Built a Flask app with SQLAlchemy persistence and nutrition-based recommendation logic.',
      'Clustered diet data using K-means to generate personalized meal plans.',
      'Prepared and normalized 500+ data records in Jupyter Notebook for model accuracy.',
    ],
    url: 'https://github.com/sambad-K/Diet Recommendation Engine',
  },
  {
    title: 'Luggage Tracking System',
    period: 'Sep 2024 – Feb 2025',
    stack: 'Node.js, Express, MongoDB, Dialogflow, JWT, Nodemailer',
    points: [
      'Built a secure REST API with 8+ endpoints and administrator JWT authentication.',
      'Implemented OTP verification, SHA-256 hashing, and real-time email updates.',
      'Added a Dialogflow chatbot for luggage claim support and status tracking.',
    ],
    url: 'https://github.com/sambad-K/Lugage-Tracking-system',
  },
];

const contactItems = [
  {
    label: 'Email',
    value: 'sambadkhatiwada939@gmail.com',
    href: 'mailto:sambadkhatiwada939@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 8.5c0-1.4 1.1-2.5 2.5-2.5h13c1.4 0 2.5 1.1 2.5 2.5v7c0 1.4-1.1 2.5-2.5 2.5h-13c-1.4 0-2.5-1.1-2.5-2.5v-7z" />
        <path d="M3 8.5l8.75 5.25L20.5 8.5" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sambad-khatiwada',
    href: 'https://linkedin.com/in/sambad-khatiwada',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 9h3v12H6z" />
        <path d="M7.5 5.5c.966 0 1.75.784 1.75 1.75S8.466 9 7.5 9 5.75 8.216 5.75 7.25 6.534 5.5 7.5 5.5z" />
        <path d="M12 13.5c0-1.1.9-2 2-2s2 .9 2 2v6h-2.5v-5c0-.276-.224-.5-.5-.5s-.5.224-.5.5v5H12v-6z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/sambad-K',
    href: 'https://github.com/sambad-K',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2C7.589 2 4 5.589 4 10c0 3.546 2.292 6.56 5.475 7.632.4.074.55-.174.55-.387 0-.19-.006-.693-.01-1.36-2.226.484-2.695-1.073-2.695-1.073-.364-.924-.888-1.171-.888-1.171-.726-.497.055-.487.055-.487.803.057 1.226.825 1.226.825.714 1.223 1.873.87 2.33.665.073-.517.28-.87.508-1.07-1.776-.202-3.644-.888-3.644-3.953 0-.873.312-1.59.824-2.15-.083-.203-.357-1.017.078-2.121 0 0 .672-.215 2.2.82a7.65 7.65 0 0 1 2-.27c.68.003 1.36.093 2 .27 1.527-1.035 2.197-.82 2.197-.82.437 1.104.163 1.918.08 2.121.513.56.823 1.277.823 2.15 0 3.073-1.87 3.748-3.65 3.947.288.248.544.738.544 1.49 0 1.075-.01 1.944-.01 2.207 0 .214.146.463.553.385C17.71 16.56 20 13.546 20 10c0-4.411-3.589-8-8-8z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Kathmandu, Nepal',
    href: 'https://www.google.com/maps/place/Kathmandu,+Nepal',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21s-6.5-4.35-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11c0 5.65-6.5 10-6.5 10z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    ),
  },
];

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [emailStatus, setEmailStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -18;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailStatus('loading');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });

      if (response.ok) {
        setEmailStatus('success');
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setEmailStatus('idle'), 3000);
      } else {
        setEmailStatus('error');
        setTimeout(() => setEmailStatus('idle'), 3000);
      }
    } catch (error) {
      setEmailStatus('error');
      setTimeout(() => setEmailStatus('idle'), 3000);
    }
  };

  return (
    <main className="min-h-screen px-6 py-8 lg:px-10 lg:py-10 bg-white">
      <header className="sticky top-4 z-30 mx-auto w-full max-w-[calc(100vw-48px)] rounded-[2rem] border border-gray-200 bg-white/95 px-6 py-4 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] navbar-animated">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[0.85rem] uppercase tracking-[0.24em] font-bold text-blue-600">
            SAMBAD KHATIWADA
          </span>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="font-semibold transition-colors duration-200 hover:text-gray-900">
                {item.title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="summary" className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-4 py-2 text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-blue-600">
            Professional Summary
          </span>
          <h1 className="mt-8 text-5xl font-semibold leading-tight text-gray-900 sm:text-6xl">
            Backend-focused engineering with production-ready APIs and AI-assisted tooling.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            I deliver reliable backend systems using Python, Django, Flask, REST API design, JWT authentication,
            and intelligent integrations. My portfolio reflects real work in video-based analytics,
            recommendation engines, and secure user experiences.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_16px_rgba(37,99,235,0.3)] transition duration-200 hover:-translate-y-0.5"
              href="#projects"
            >
              View Projects
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-gray-50 px-7 py-3 text-sm font-semibold text-gray-900 transition duration-200 hover:-translate-y-0.5"
              href="#contact"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div
          className="relative min-h-[420px] overflow-hidden rounded-[2.25rem] border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-out will-change-transform"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
        >
          <Image
            src="/profile.jpg"
            alt="Sambad Khatiwada"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 to-transparent" />
        </div>
      </section>

      <section id="skills" className="mt-24 rounded-[2rem] border border-gray-200 bg-white px-8 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <span className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-blue-600">Technical Skills</span>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
          Practical backend and ML tooling.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div key={skill} className="rounded-[1.5rem] border border-gray-200 bg-gray-50 px-6 py-5 text-gray-900 font-semibold transition duration-200 hover:-translate-y-1 hover:bg-blue-50 hover:border-blue-200">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mt-24 rounded-[2rem] border border-gray-200 bg-white px-8 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <span className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-blue-600">Projects</span>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
          Portfolio projects from your CV.
        </h2>
        <div className="mt-8 space-y-8">
          {projects.map((project) => (
            <article key={project.title} className="rounded-[1.75rem] border border-gray-200 bg-gray-50 p-8 transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold text-gray-900">{project.title}</h3>
                <span className="text-sm uppercase tracking-[0.18em] text-blue-600 font-semibold">{project.period}</span>
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">{project.stack}</p>
              <ul className="mt-4 space-y-3 text-gray-700 leading-7">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-blue-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a className="mt-6 inline-flex text-blue-600 font-semibold hover:text-blue-700" href={project.url} target="_blank" rel="noreferrer">
                GitHub repo
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="mt-24 rounded-[2rem] border border-gray-200 bg-white px-8 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <span className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-blue-600">Education</span>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
          Academic foundation for engineering work.
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-xl font-semibold text-gray-900">B.E. in Computer Engineering</h3>
            <p className="mt-3 text-gray-600">Himalaya College of Engineering, Tribhuvan University</p>
            <p className="mt-3 text-sm uppercase tracking-[0.16em] text-blue-600 font-semibold">Apr 2022 – May 2026</p>
          </div>
          <div className="rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-xl font-semibold text-gray-900">Higher Secondary Education – Science (+2)</h3>
            <p className="mt-3 text-gray-600">SOS Hermann Gmeiner School</p>
            <p className="mt-3 text-sm uppercase tracking-[0.16em] text-blue-600 font-semibold">Aug 2020 – Jan 2022</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mt-24 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 px-8 py-12 shadow-[0_28px_80px_rgba(0,0,0,0.16)] backdrop-blur-2xl">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Contact</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">
              Let’s turn your next backend or AI idea into production.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              I’m available for portfolio development, backend architecture, API design, and machine learning
              integrations that stay fast and readable.
            </p>
          </div>
          <a
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 sm:w-auto"
            href="mailto:sambadkhatiwada939@gmail.com"
          >
            Email Me
          </a>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {contactItems.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[1.5rem] border border-[var(--border)] bg-[rgba(255,255,255,0.04)] p-5 transition duration-200 hover:-translate-y-1 hover:border-[rgba(79,140,255,0.28)]"
            >
              <div className="flex items-center gap-4 text-[var(--text)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,255,255,0.08)] text-[var(--accent)] transition duration-200 group-hover:bg-[rgba(79,140,255,0.16)]">
                  {contact.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">{contact.label}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{contact.value}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
