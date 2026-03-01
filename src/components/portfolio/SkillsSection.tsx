import React, { useState, useEffect, useRef } from 'react';
import { skills, Skill } from '@/data/portfolioData';
import { Code, Beaker, Calculator, Wrench } from 'lucide-react';

type SkillCategory = Skill['category'];

const categoryConfig: Record<SkillCategory, { icon: React.ElementType; gradient: string; color: string }> = {
  'Technology': { icon: Code, gradient: 'from-blue-500 to-cyan-500', color: 'bg-blue-500' },
  'Science': { icon: Beaker, gradient: 'from-purple-500 to-pink-500', color: 'bg-purple-500' },
  'Mathematics': { icon: Calculator, gradient: 'from-orange-500 to-yellow-500', color: 'bg-orange-500' },
  'Engineering': { icon: Wrench, gradient: 'from-green-500 to-emerald-500', color: 'bg-green-500' },
};

const SkillBar: React.FC<{ skill: Skill; animate: boolean; delay: number }> = ({ skill, animate, delay }) => {
  const config = categoryConfig[skill.category];

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
          {skill.name}
        </span>
        <span className="text-gray-500 text-xs font-mono">{skill.level}%</span>
      </div>
      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${config.gradient} transition-all duration-1000 ease-out`}
          style={{
            width: animate ? `${skill.level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Technology');
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Reset animation when category changes
  useEffect(() => {
    setAnimate(false);
    const timer = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const filteredSkills = skills.filter((s) => s.category === activeCategory);
  const allCategories = Object.keys(categoryConfig) as SkillCategory[];

  // Calculate average for each category
  const categoryAverages = allCategories.map((cat) => {
    const catSkills = skills.filter((s) => s.category === cat);
    const avg = Math.round(catSkills.reduce((sum, s) => sum + s.level, 0) / catSkills.length);
    return { category: cat, average: avg, count: catSkills.length };
  });

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-[#0a0f1e] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase">Competencies</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            Skills &{' '}
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Proficiencies
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Category Overview Cards */}
          <div className="space-y-4">
            {categoryAverages.map((cat) => {
              const config = categoryConfig[cat.category];
              const Icon = config.icon;
              const isActive = activeCategory === cat.category;

              return (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10 border-cyan-400/30 shadow-lg shadow-cyan-500/5'
                      : 'bg-[#141d30] border-white/5 hover:border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>
                        {cat.category}
                      </h4>
                      <p className="text-gray-500 text-xs mt-0.5">{cat.count} skills</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
                        {cat.average}%
                      </div>
                      <p className="text-gray-500 text-xs">avg</p>
                    </div>
                  </div>

                  {/* Mini progress bar */}
                  <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${config.gradient} transition-all duration-700`}
                      style={{ width: animate ? `${cat.average}%` : '0%' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Skills */}
          <div className="lg:col-span-2">
            <div className="bg-[#141d30] rounded-2xl border border-white/5 p-8">
              <div className="flex items-center gap-3 mb-8">
                {(() => {
                  const config = categoryConfig[activeCategory];
                  const Icon = config.icon;
                  return (
                    <>
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${config.gradient} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{activeCategory}</h3>
                        <p className="text-gray-500 text-sm">{filteredSkills.length} skills in this category</p>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="space-y-5">
                {filteredSkills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    animate={animate}
                    delay={index * 100}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
