import React from 'react';
import { navLinks } from '@/data/portfolioData';
import { Atom, Github, Linkedin, Globe, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080c18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Atom className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                STEM<span className="text-cyan-400">folio</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Umar Aadil's comprehensive STEM portfolio showcasing projects, achievements, and skills for Direct School Admission (DSA) application.
            </p>
            <div className="flex gap-3">
              
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* STEM Areas */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">STEM Areas</h4>
            <ul className="space-y-2.5">
              {[
                'Data Analysis',
                'Research Skills',
                'Hardware Interaction',
                'Digital Literacy',
                'Electronics',
                'Problem Solving & Optimization',
                'Numerical & Computational Skills',
              ].map((area) => (
                <li key={area}>
                  <button
                    onClick={() => scrollTo('#projects')}
                    className="text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                  >
                    {area}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* DSA Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">DSA Information</h4>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm leading-relaxed">
                This portfolio is prepared for the Direct School Admission (DSA-Sec) exercise for admission to Secondary Schools in Singapore.
              </p>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-gray-300 text-sm font-medium">Talent Area</p>
                <p className="text-cyan-400 text-sm mt-1">Science, Technology, Engineering & Mathematics (STEM)</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-gray-300 text-sm font-medium">Application Year</p>
                <p className="text-cyan-400 text-sm mt-1">2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2026 Umar Aadil. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
