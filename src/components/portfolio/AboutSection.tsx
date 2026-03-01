import React from 'react';
import { IMAGES } from '@/data/portfolioData';
import { Beaker, Drill, Cpu, Calculator, BookOpen, Globe } from 'lucide-react';

const AboutSection: React.FC = () => {
  const interests = [
    { icon: Beaker, label: 'Scientific Research', color: 'from-purple-500 to-pink-500' },
    { icon: Drill, label: 'Engineering', color: 'from-blue-500 to-cyan-500' },
    { icon: Cpu, label: 'Robotics', color: 'from-green-500 to-emerald-500' },
    { icon: Calculator, label: 'Mathematics', color: 'from-orange-500 to-yellow-500' },
    { icon: BookOpen, label: 'Research ', color: 'from-red-500 to-rose-500' },
    { icon: Globe, label: 'Environmental Science', color: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0f1729] relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">Get to Know Me</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Profile Image & Quick Info */}
          <div className="lg:col-span-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="/images/profile.jpg"
                  alt="Umar Aadil"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1729] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl">Umar Aadil</h3>
                  <p className="text-cyan-400 text-sm">Primary 6 Cannosian</p>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="mt-6 space-y-3">
              {[
                { label: 'School', value: 'Cannosa Catholic Primary School' },
                { label: 'Level', value: 'Primary 6' },
                { label: 'CCA', value: 'Infocomm Club' },
                { label: 'Leadership Postion', value: 'School Prefect & Green Leader' },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between px-4 py-3 bg-white/5 rounded-xl border border-white/5"
                >
                  <span className="text-gray-400 text-sm">{fact.label}</span>
                  <span className="text-white text-sm font-medium">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
         
          {/* About Text & Interests */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">My STEM Journey</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  From young, I have always been curious about how things work, especially in science and engineering. I enjoy building, experimenting and figuring things out myself. 
                  Instead of just reading about concepts, I like testing ideas hands-on because it helps me understand better and keeps me excited about learning.
                </p>
                <p>
                  Some of the projects I enjoyed building include a Ferris wheel model, a syringe pump lift, a periscope and a crawler robot. 
                  Working on these projects taught me patience, problem-solving and creativity, especially when things didn’t work the first time. 
                  I liked the challenge of improving my designs until they functioned better.
                </p>
                <p>
                  I am particularly fascinated by airplanes — how they are powered, how lift works, and how such heavy machines stay in the air. 
                  I spent many hours experimenting with paper airplanes, adjusting folds, weight and throwing techniques to see which design could fly the furthest or most smoothly. 
                  It became something I kept refining because I enjoyed the process of trial, error and improvement.
                </p>
                <p>
                  Because airplanes frequently fly near my school, I became interested in the issue of aircraft noise. 
                  I decided to explore noise pollution caused by airplanes as a topic, as it affects our learning environment. 
                  This helped me connect science concepts to real-life situations and think about how STEM can help address everyday challenges.
                </p>
                <p>
                  Through Mathematics and Science in school, my interest in STEM continues to grow. 
                  I enjoy understanding how theories apply to real life and asking questions beyond what is taught in class.
                  I am still working on improving how I express complex ideas clearly, but I am determined to keep improving and learning.
                </p>
                <p>
                  Overall, my interest in building, experimenting and understanding real-world problems has strengthened my passion for STEM. 
                  I hope to continue exploring this field, developing my skills and possibly contributing solutions to challenges in the future.
                </p>
              </div>
            </div>

             {/* Aspirations */}
            <div className="p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl border border-blue-500/20">
              <h4 className="text-lg font-bold text-white mb-2">Personal Statement</h4>
              <p className="text-gray-300 leading-relaxed">
               Primary 6 student with a strong interest in STEM (Science, Technology, Engineering, and Mathematics) and a proven leadership track record as School Prefect for three years (2024 – 2026) and Green Leader in 2026. 
               Enjoys working on science-related projects, working with classmates, and leading projects that improve the school environment.
              </p>
            </div>

            {/* Interest Areas */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Areas of Interest</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {interests.map((interest) => (
                  <div
                    key={interest.label}
                    className="group flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-400/30 hover:bg-white/10 transition-all cursor-default"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${interest.color} flex items-center justify-center flex-shrink-0`}>
                      <interest.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                      {interest.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
