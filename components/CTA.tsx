'use client';

import React from 'react';
import { Trophy, Mail, MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-green-500/10 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="card border-blue-500/50 py-16 text-center">
          {/* Icon */}
          <Trophy className="mx-auto mb-6 text-blue-400 animate-bounce" size={48} />

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Siap untuk Kolaborasi?
          </h2>

          {/* Description */}
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            Saya terbuka untuk remote job, beasiswa kuliah, atau proyek kolaborasi yang serius. 
            Mari kita ciptakan sesuatu yang luar biasa bersama.
          </p>

          {/* Opportunity List */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <div className="text-blue-400 font-bold mb-2">💻 Remote Job</div>
              <p className="text-sm text-gray-400">Full Stack Developer · Flexible Hours</p>
            </div>
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <div className="text-green-400 font-bold mb-2">🎓 Beasiswa Kuliah</div>
              <p className="text-sm text-gray-400">S2/D1 · Dalam & Luar Negeri</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <div className="text-purple-400 font-bold mb-2">🤝 Kolaborasi</div>
              <p className="text-sm text-gray-400">Project Based · Partnership</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <a
              href="https://wa.me/62882009725053?text=Halo%20Rizki!%20Saya%20ingin%20menawarkan%20peluang%20kerja%2Fbeasiswa%20untuk%20kamu."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              WhatsApp Saya
            </a>
            <a
              href="mailto:rizkihub7@gmail.com"
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Kirim Email
            </a>
          </div>

          {/* Quick Contact Info */}
          <div className="text-sm text-gray-400">
            <p>Respon cepat: &lt; 24 jam ⚡</p>
          </div>
        </div>
      </div>
    </section>
  );
}
