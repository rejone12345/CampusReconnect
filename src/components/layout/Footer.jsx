import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Twitter, Linkedin, Github, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-du-navy text-gray-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="text-white font-bold text-xl">
              CampusReConnect
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            A university-specific research collaboration and academic networking
            platform exclusively for Rajshahi University of Engineering and
            Technology community.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {[
              { Icon: Twitter, href: "https://x.com/" },
              { Icon: Linkedin, href: "https://www.linkedin.com/" },
              { Icon: Github, href: "https://github.com/" },
              { Icon: Mail, href: "mailto:hello@campusreconnect.com" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-gray-300 hover:bg-white/20 hover:text-white transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Platform */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Platform
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Privacy Policy", "/privacy"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* University */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Rajshahi University of Engineering and Technology
          </h3>
          <ul className="space-y-2 text-sm">
            {["Est. 1964", "Rajshahi-6200, Bangladesh", "www.ruet.ac.bd"].map(
              (item, i) => (
                <li key={i} className="text-gray-400">
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
        <span>
          © {new Date().getFullYear()} CampusReConnect. Rajshahi University of
          Engineering and Technology.
        </span>
        <span>Built with ❤️ for academic excellence.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
