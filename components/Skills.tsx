'use client';

import React from 'react';
import { Code2, Database, Zap, Layers } from 'lucide-react';

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      id: 'frontend',
      title: 'Frontend',
      icon: <Code2 className="w-6 h-6" />,
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      icon: <Layers className="w-6 h-6" />,
      skills: ['Laravel', 'PHP', 'Node.js', 'REST API', 'GraphQL', 'Python'],
    },
    {
      id: 'database',
      title: 'Database',
      icon: <Database className="w-6 h-6" />,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Redis'],
    },
    {
      id: 'tools',
      title: 'Tools & DevOps',
      icon: <Zap className="w-6 h-6" />,
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD', 'Linux'],
    },
    {
      id: 'iot',
      title: 'IoT & Hardware',
      icon: <Zap className="w-6 h-6" />,
      skills: ['Arduino', 'Raspberry Pi', 'Sensor Integration', 'Firmware'],
    },
    {
      id: 'other',
      title: 'Other',
      icon: <Code2 className="w-6 h-6" />,
      skills: ['System Design', 'Web Scraping', 'AI/ML Basics', 'Agile Methodology'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Keahlian & Teknologi
          </h2>
          <p className="text-gray-400 max-w-2xl">
            10+ teknologi yang sudah dikuasai dengan pengalaman praktis
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="card group animate-fade-in-up delay-{idx} hover:glow-blue"
            >
              {/* Icon */}
              <div className="mb-4 p-3 rounded-lg bg-blue-500/20 w-fit group-hover:bg-blue-500/30 transition">
                <div className="text-blue-400">
                  {category.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-4 group-hover:text-blue-400 transition">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill, skillIdx) => (
                  <li key={skillIdx} className="text-gray-300 text-sm flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-150 transition"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Learning Path */}
        <div className="mt-16 p-8 card text-center">
          <h3 className="text-2xl font-bold mb-4">Terus Belajar & Berkembang</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Selalu update dengan teknologi terbaru dan best practices dalam industri web development. 
            Passionate tentang continuous learning dan sharing knowledge dengan komunitas.
          </p>
          <div className="inline-flex gap-4">
            <a href="#contact" className="btn-primary">
              Mari Kolaborasi
            </a>
            <a href="#" className="btn-secondary">
              Lihat Blog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
