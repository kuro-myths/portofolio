'use client';

import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
  icon: string;
  status: 'active' | 'completed' | 'planning';
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 'gelar-id',
      title: 'Gelar.id',
      description: 'Platform edukasi digital untuk kebutuhan akademik',
      longDescription: 'Platform pembelajaran online yang menghubungkan siswa dengan materi berkualitas tinggi dan mentor berpengalaman.',
      technologies: ['Next.js', 'Laravel', 'MySQL', 'Tailwind CSS', 'Stripe'],
      link: '#',
      icon: '🎓',
      status: 'active',
    },
    {
      id: 'simpeg-smart',
      title: 'SIMPEG-SMART',
      description: 'Sistem manajemen kepegawaian terintegrasi AI',
      longDescription: 'Sistem manajemen SDM enterprise dengan fitur payroll, attendance, dan analytics menggunakan machine learning.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'React', 'Firebase'],
      link: '#',
      icon: '📊',
      status: 'active',
    },
    {
      id: 'iot-smart-home',
      title: 'IoT Smart Home',
      description: 'Sistem otomasi rumah pintar dengan kontrol real-time',
      longDescription: 'Sistem smart home yang mengintegrasikan sensor IoT dengan dashboard web untuk monitoring dan kontrol suhu, pencahayaan, dan keamanan.',
      technologies: ['Arduino', 'IoT', 'Node.js', 'MongoDB', 'React'],
      link: '#',
      icon: '🏠',
      status: 'completed',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Proyek Unggulan
          </h2>
          <p className="text-gray-400 max-w-2xl">
            Koleksi proyek nyata yang telah dibangun dan dikembangkan
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="card group h-full flex flex-col animate-fade-in-up delay-{idx}"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">
                {project.icon}
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'active'
                      ? 'bg-green-500/20 text-green-300'
                      : project.status === 'completed'
                        ? 'bg-blue-500/20 text-blue-300'
                        : 'bg-yellow-500/20 text-yellow-300'
                  }`}
                >
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4 flex-grow">
                {project.longDescription}
              </p>

              {/* Technologies */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3 mt-auto">
                {project.link && (
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition group/link"
                  >
                    <span>Lihat Demo</span>
                    <ExternalLink size={16} className="group-hover/link:translate-x-1 transition" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition"
                  >
                    <Github size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-12 text-center">
          <a href="#" className="btn-secondary">
            Lihat Semua Proyek →
          </a>
        </div>
      </div>
    </section>
  );
}
