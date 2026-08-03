import React from 'react';
import { GraduationCap, Users, BookOpen, Award, Globe, Target } from 'lucide-react';

const milestones = [
  { year: '1964', label: 'Rajshahi University of Engineering and Technology Founded' },
  { year: '2020', label: 'Digital Research Initiative Launched' },
  { year: '2023', label: 'CampusReConnect Pilot Phase' },
  { year: '2024', label: 'Platform Full Launch' },
  { year: '2026', label: '2,800+ Active Researchers' },
];

const team = [
  { name: 'Prof. Rashid Mahmud',  role: 'Platform Director',       dept: 'Vice Chancellorship',      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rashid' },
  { name: 'Dr. Sabina Khatun',   role: 'Technical Lead',           dept: 'CSE Department',            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sabina' },
  { name: 'Md. Tanvir Ahmed',    role: 'Research Coordinator',     dept: 'Research & Development',   avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tanvir' },
  { name: 'Roksana Parvin',      role: 'Community Manager',        dept: 'Student Affairs',           avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=roksana' },
];

const values = [
  { icon: Target,        title: 'Mission',      desc: 'To foster interdisciplinary research collaboration and academic excellence within the Rajshahi University of Engineering and Technology community.' },
  { icon: Globe,         title: 'Vision',       desc: 'To become the leading academic networking platform for South Asian universities, starting from RUET.' },
  { icon: Award,         title: 'Values',       desc: 'Academic integrity, open collaboration, inclusivity, and the pursuit of knowledge-driven impact.' },
];

const About = () => (
  <div>
    {/* Hero */}
    <section className="bg-gradient-to-br from-du-navy to-primary-800 text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <GraduationCap size={32} className="text-white" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">About CampusReConnect</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
          We are building the definitive academic collaboration platform for the Rajshahi University of Engineering and Technology —
          a trusted space where research thrives and connections form.
        </p>
      </div>
    </section>

    {/* Mission / Vision / Values */}
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.title} className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <v.icon size={22} className="text-primary-700 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{v.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-12">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={i} className="flex items-start gap-6 pl-14 relative">
                <div className="absolute left-4 top-0.5 w-4 h-4 rounded-full bg-primary-600 border-2 border-white dark:border-gray-950 ring-2 ring-primary-200 dark:ring-primary-800" />
                <div>
                  <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">{m.year}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{m.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-12">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <div key={m.name} className="card p-6 text-center hover:shadow-md transition-shadow">
              <img src={m.avatar} alt={m.name} className="w-20 h-20 rounded-full mx-auto mb-4 ring-4 ring-gray-100 dark:ring-gray-800" />
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">{m.name}</h4>
              <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mt-1">{m.role}</p>
              <p className="text-xs text-gray-400 mt-1">{m.dept}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
