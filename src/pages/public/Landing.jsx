import React       from 'react';
import { Link }    from 'react-router-dom';
import { motion }  from 'framer-motion';
import {
  ArrowRight, GraduationCap, Users, BookOpen, Bot, Shield,
  Star, Network, FlaskConical, TrendingUp, CheckCircle2,
} from 'lucide-react';

const features = [
  { icon: FlaskConical, title: 'Research Sharing',      desc: 'Publish and discover cutting-edge research from every department at the University of Dhaka.',      color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
  { icon: Users,        title: 'Academic Networking',   desc: 'Connect with faculty, fellow researchers, and students across disciplines for meaningful collaboration.',  color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
  { icon: Network,      title: 'Communities',           desc: 'Join department-specific research communities led by faculty to stay updated on the latest work.',        color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
  { icon: Bot,          title: 'AI Research Assistant', desc: 'Auto-generated summaries, personalized research suggestions, and an intelligent AI chat assistant.',      color: 'text-violet-600 bg-violet-50 dark:bg-violet-900/20' },
  { icon: TrendingUp,   title: 'Citation Tracking',     desc: 'Track your h-index, citations, and academic impact all in one unified dashboard.',                      color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20' },
  { icon: Shield,       title: 'Institutional Trust',   desc: 'Exclusively for @du.ac.bd email holders — a verified, trusted academic environment.',                    color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
];

const stats = [
  { label: 'Researchers', value: '2,800+' },
  { label: 'Research Posts', value: '1,200+' },
  { label: 'Communities', value: '89' },
  { label: 'Departments', value: '50+' },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.45 } }) };

const Landing = () => (
  <div className="overflow-hidden">
    {/* ─── Hero ─────────────────────────────────────────────── */}
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-950 via-du-navy to-primary-800 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #ffffff22 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 rounded-full px-4 py-1.5 text-sm mb-6 backdrop-blur">
            <GraduationCap size={15} className="text-du-gold" />
            Rajshahi University of Engineering and Technology · Est. 1964
          </span>
        </motion.div>

        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
        >
          Where RUET Research<br />
          <span className="bg-gradient-to-r from-du-gold to-amber-300 bg-clip-text text-transparent">Meets Collaboration</span>
        </motion.h1>

        <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          CampusReConnect is the exclusive academic networking and research collaboration platform
          for the Rajshahi University of Engineering and Technology community.
        </motion.p>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/register" className="btn-primary text-base px-6 py-3 shadow-xl hover:shadow-primary-500/30 flex items-center gap-2">
            Join CampusReConnect <ArrowRight size={18} />
          </Link>
          <Link to="/about" className="btn text-white border border-white/30 hover:bg-white/10 text-base px-6 py-3">
            Learn More
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl py-4 px-3">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-white/60 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 40C480 80 240 0 0 40L0 80Z" className="fill-gray-50 dark:fill-gray-950" />
        </svg>
      </div>
    </section>

    {/* ─── Features ─────────────────────────────────────────── */}
    <section className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Everything You Need for Academic Excellence
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Built specifically for the Rajshahi University of Engineering and Technology — a professional academic platform that understands your research needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="card p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className={`w-11 h-11 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                <f.icon size={22} />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ─── CTA ──────────────────────────────────────────────── */}
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-gradient-to-r from-du-navy to-primary-700 rounded-3xl p-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Elevate Your Research?
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">
            Join thousands of Rajshahi University of Engineering and Technology researchers already collaborating on CampusReConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-3 shadow-lg">
              Create Free Account
            </Link>
            <Link to="/login" className="btn text-white border border-white/30 hover:bg-white/10 text-base px-8 py-3">
              Sign In
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-5 flex items-center justify-center gap-1.5">
            <CheckCircle2 size={14} className="text-green-400" />
            Exclusively for @ruet.ac.bd institutional emails
          </p>
        </div>
      </div>
    </section>
  </div>
);

export default Landing;
