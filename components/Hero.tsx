'use client';

import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const stats = [
    { number: '5+', label: 'Projects' },
    { number: '10+', label: 'Technologies' },
    { number: '75+', label: 'Certificates' },
    { number: '3+', label: 'Years Learning' },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/rizki-habibi',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/rizki-habibi',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:rizkihub7@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <section id="home" className="pt-32 pb-20 px-6 relative overflow-hidden min-h-screen flex items-center">
      {/* Background effects */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-20 -z-10"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="mb-8 inline-block">
              <span className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-medium">
                🚀 Developer Independen · Jember, Indonesia
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Halo, saya{' '}
              <span className="gradient-text">Rizki Habibi.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              Full Stack Developer · Digital Creator · Problem Solver. 
              Membangun aplikasi web, mengeksplorasi IoT, dan mengembangkan solusi digital yang berguna.
            </p>

            {/* Tech Stack */}
            <div className="mb-8 flex flex-wrap gap-2">
              {['Laravel', 'Next.js', 'React', 'PHP', 'MySQL', 'IoT'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#projects"
                className="btn-primary flex items-center gap-2 group"
              >
                Jelajahi Karya
                <ChevronDown size={18} className="group-hover:translate-y-1 transition" />
              </a>
              <a
                href="#contact"
                className="btn-secondary"
              >
                Hubungi Saya
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon size={28} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Side - Visual Assets */}
          <div className="relative h-96 md:h-auto animate-slide-in-right">
            {/* Floating cards with visual assets */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Main developer illustration */}
              <div className="absolute w-64 h-64 card glass border-blue-500/50 hover:border-blue-400/80 transition delay-0 animate-bounce">
                <div className="w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-32 h-32">
                    <defs>
                      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="95" fill="url(#grad1)" opacity="0.1" />
                    <rect x="40" y="50" width="120" height="80" rx="8" fill="none" stroke="#3b82f6" strokeWidth="3" />
                    <rect x="45" y="55" width="110" height="65" fill="none" stroke="#3b82f6" strokeWidth="2" />
                    <line x1="60" y1="130" x2="140" y2="130" stroke="#3b82f6" strokeWidth="3" />
                    <circle cx="100" cy="130" r="8" fill="#3b82f6" />
                  </svg>
                </div>
              </div>

              {/* Projects card - top right */}
              <div className="absolute top-0 right-0 w-40 h-40 card glass border-purple-500/50 delay-1 animate-fade-in-up">
                <div className="w-full h-full flex items-center justify-center p-4">
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-24 h-24">
                    <defs>
                      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="95" fill="url(#grad2)" opacity="0.1" />
                    <rect x="30" y="40" width="50" height="50" rx="4" fill="none" stroke="#3b82f6" strokeWidth="2" />
                    <rect x="90" y="40" width="50" height="50" rx="4" fill="none" stroke="#8b5cf6" strokeWidth="2" />
                    <circle cx="100" cy="120" r="15" fill="#10b981" opacity="0.8" />
                  </svg>
                </div>
              </div>

              {/* Skills card - bottom left */}
              <div className="absolute bottom-0 left-0 w-40 h-40 card glass border-green-500/50 delay-2 animate-fade-in-up">
                <div className="w-full h-full flex items-center justify-center p-4">
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-24 h-24">
                    <defs>
                      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="95" fill="url(#grad3)" opacity="0.1" />
                    <rect x="30" y="40" width="140" height="8" rx="4" fill="#10b981" opacity="0.3" />
                    <rect x="30" y="40" width="110" height="8" rx="4" fill="#10b981" />
                    <rect x="30" y="65" width="140" height="8" rx="4" fill="#06b6d4" opacity="0.3" />
                    <rect x="30" y="65" width="125" height="8" rx="4" fill="#06b6d4" />
                  </svg>
                </div>
              </div>

              {/* Achievement card - bottom right */}
              <div className="absolute bottom-10 right-10 w-40 h-40 card glass border-yellow-500/50 delay-3 animate-fade-in-up">
                <div className="w-full h-full flex items-center justify-center p-4">
                  <div className="text-6xl animate-bounce">🏆</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
