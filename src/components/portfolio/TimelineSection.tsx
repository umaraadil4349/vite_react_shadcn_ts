import React from 'react';
import { Rocket, Atom, Bot, Microscope, Cpu,PlaneLanding } from 'lucide-react';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const milestones: Milestone[] = [
  {
    year: '2023',
    title: 'Return to Singapore',
    description: 'Migrated from Melbourne, Australia back to Singapore after cochlear journey to continue education here.',
    icon: PlaneLanding,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    year: '2024',
    title: 'Talent Discovery Certificate, Emerging Innovator (Leader)',
    description: 'Top 10 percentile in Technology Aptitude, Certified by MIT, IIM and IIT. ',
    icon: Cpu,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    year: '2024',
    title: 'Sony Creative Science Award ',
    description: 'Best Effort in designing and making a creative toy.',
    icon: Microscope,
    color: 'from-green-500 to-emerald-500',
  },
  {
    year: '2025',
    title: ' RoboRoarZ Robotics Competition at SUTD',
    description: 'Took part in a national level competition, representing school.',
    icon: Bot,
    color: 'from-purple-500 to-pink-500',
  },
  {
    year: '2025',
    title: 'AeroXperience Drone Enrichment Program',
    description: 'Took part in a national level competition, representing school. Gained experience in aircraft flying and control of drone.',
    icon: Rocket,
    color: 'from-red-500 to-rose-500',
  },
  {
    year: '2025',
    title: 'Singapore Invention Convention',
    description: 'Achieved the Young Changemakers award, with the SoraAura project.',
    icon: Atom,
    color: 'from-cyan-500 to-blue-500',
  },
];

const TimelineSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0f1e] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">My Journey</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            STEM{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent lg:-translate-x-px" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 lg:gap-0 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Icon (center on desktop) */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 z-10">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${milestone.color} flex items-center justify-center shadow-lg ring-4 ring-[#0a0f1e]`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`ml-20 lg:ml-0 lg:w-[calc(50%-3rem)] ${isLeft ? 'lg:pr-0 lg:text-right' : 'lg:pl-0 lg:text-left'}`}>
                    <div className={`bg-[#141d30] rounded-2xl border border-white/5 p-6 hover:border-cyan-400/20 transition-all`}>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${milestone.color} text-white mb-3`}>
                        {milestone.year}
                      </span>
                      <h4 className="text-white font-bold text-lg mb-2">{milestone.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden lg:block lg:w-[calc(50%-3rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
