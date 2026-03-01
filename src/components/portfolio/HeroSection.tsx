import React, { useEffect, useState } from 'react';
import { IMAGES } from '@/data/portfolioData';
import { ChevronDown, Sparkles, GraduationCap } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="STEM Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/80 via-[#0a0f1e]/70 to-[#0f1729]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/60 to-transparent" />
      </div>
      {/* Right-hand side translucent image */}
      <div className="absolute top-1/2 right-20 transform -translate-y-1/2">
        <img
          src='/images/pfp.jpg' // replace with your image
          alt="Profile"
          className="w-80 h-80 rounded-full object-cover opacity-80 backdrop-blur-sm"
        />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">
              Direct School Admission (DSA) — STEM Portfolio
            </span>
          </div>

          {/* Name */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Umar{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Aadil
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-xl sm:text-2xl text-gray-300 mb-4 font-light transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Aspiring Scientist & Engineer
          </p>

          {/* Description */}
          <p
            className={`text-gray-400 text-lg max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-400 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            I am applying for Direct School Admission in STEM and Leadership because I enjoy understanding how things work and using science and technology to solve real-life problems. Over the past few years, I have taken part in various competitions, which helped me develop my curiosity and problem-solving skills.
            

            
          </p>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-8 mb-10 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {[
              { value: '6+', label: 'Competitions' },
              { value: '11+', label: 'Awards Won' },
              { value: '5+ years', label: 'Leadership Experience' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-[600ms] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <button
              onClick={scrollToProjects}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              View My Achievements
            </button>
            <button
              onClick={scrollToAbout}
              className="px-8 py-4 border border-gray-600 text-gray-300 font-semibold rounded-xl hover:border-cyan-400/50 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all"
            >
              Learn About Me
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
