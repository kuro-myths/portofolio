'use client';

import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'GitHub', href: 'https://github.com/rizki-habibi' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/rizki-habibi' },
    { label: 'Email', href: 'mailto:rizkihub7@gmail.com' },
  ];

  return (
    <footer className="border-t border-gray-700/30 py-12 px-6 glass">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold gradient-text mb-2">Rizki Habibi</h3>
            <p className="text-gray-400 text-sm">
              Full Stack Developer · Digital Creator · Problem Solver
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-blue-400 transition text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-blue-400 transition text-sm">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-400 hover:text-blue-400 transition text-sm">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-400 transition text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/rizki-habibi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/rizki-habibi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:rizkihub7@gmail.com"
                className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/30 pt-8">
          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p className="flex items-center justify-center gap-2 mb-2">
              © {currentYear} Rizki Habibi. Dibuat dengan
              <Heart size={16} className="text-red-500 animate-pulse" />
              menggunakan Next.js & Tailwind CSS
            </p>
            <p className="text-xs text-gray-500">
              All rights reserved. | Last updated: {new Date().toLocaleDateString('id-ID')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
