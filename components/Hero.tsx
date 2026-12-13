'use client';

import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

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

          {/* Right Side - Stats Grid */}
          <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="card flex flex-col items-center justify-center py-8 delay-{idx}"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-center text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
