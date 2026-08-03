import React, { useState } from 'react';
import { Shield, FileText } from 'lucide-react';

const sections = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    icon: Shield,
    content: [
      { h: 'Information We Collect', p: 'We collect information you provide directly to us when you create an account, including your name, institutional email address (@ruet.ac.bd), department, and profile information. We also collect usage data such as posts, interactions, and preferences.' },
      { h: 'How We Use Your Information', p: 'We use the information we collect to provide, maintain, and improve our services; to personalize your academic experience; to communicate with you about updates and research activity; and to provide AI-powered research recommendations.' },
      { h: 'Data Sharing', p: 'CampusReConnect does not sell your personal data. Information is shared only within the Rajshahi University of Engineering and Technology academic community as part of platform functionality. We may share anonymized aggregate data for research purposes.' },
      { h: 'Data Security', p: 'We implement industry-standard security measures including encrypted data transmission (TLS), JWT-based authentication, and regular security audits to protect your personal information.' },
      { h: 'Your Rights', p: 'You have the right to access, correct, or delete your personal data at any time through your account settings. You may also request data export or account deletion by contacting support@campusreconnect.ruet.ac.bd.' },
      { h: 'Cookies', p: 'We use essential cookies for authentication and preferences. No third-party tracking cookies are used without explicit consent.' },
    ],
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    icon: FileText,
    content: [
      { h: 'Eligibility',          p: 'CampusReConnect is exclusively available to current students, faculty, and staff of the Rajshahi University of Engineering and Technology with valid @ruet.ac.bd email addresses.' },
      { h: 'Acceptable Use',       p: 'You agree to use the platform only for lawful academic and research purposes. Prohibited activities include harassment, plagiarism, spam, and sharing non-academic content. All posts must adhere to academic integrity standards.' },
      { h: 'Content Ownership',    p: 'You retain intellectual property rights to the research content you post. By posting, you grant CampusReConnect a limited license to display your content within the platform.' },
      { h: 'Faculty Privileges',   p: 'Faculty members may create and manage research communities. Faculty-led communities are marked with a verified badge. Faculty are responsible for moderating their communities.' },
      { h: 'Account Termination',  p: 'We reserve the right to suspend or terminate accounts that violate these terms. Users may appeal decisions by contacting the platform administration.' },
      { h: 'Disclaimer',           p: 'CampusReConnect is provided "as is." The Rajshahi University of Engineering and Technology and platform administrators are not liable for research content posted by users.' },
    ],
  },
];

const PrivacyTerms = () => {
  const [active, setActive] = useState('privacy');
  const current = sections.find((s) => s.id === active);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="bg-du-navy text-white py-14 text-center">
        <h1 className="text-4xl font-extrabold mb-2">Legal</h1>
        <p className="text-white/70">Privacy Policy & Terms of Service</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${active === s.id ? 'bg-du-navy text-white shadow-sm' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              <s.icon size={15} /> {s.title}
            </button>
          ))}
        </div>

        <div className="card p-8 space-y-8">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
            {current.title}
          </h2>
          <p className="text-xs text-gray-400">Last updated: March 1, 2026</p>
          {current.content.map((item) => (
            <div key={item.h}>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{item.h}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.p}</p>
            </div>
          ))}

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-sm text-gray-400">
            Questions? Contact{' '}
            <a href="mailto:support@campusreconnect.ruet.ac.bd" className="text-primary-600 dark:text-primary-400 underline">
              support@campusreconnect.ruet.ac.bd
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyTerms;
