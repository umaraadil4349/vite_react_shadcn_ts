import React, { useState } from 'react';
import { achievements, Achievement } from '@/data/portfolioData';
import { Trophy, Medal, Star, Award, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

const typeConfig: Record<Achievement['type'], { icon: React.ElementType; gradient: string; border: string; label: string }> = {
  gold: { icon: Trophy, gradient: 'from-yellow-500 to-amber-500', border: 'border-yellow-500/30', label: 'Gold' },
  silver: { icon: Medal, gradient: 'from-gray-300 to-gray-400', border: 'border-gray-400/30', label: 'Silver' },
  bronze: { icon: Medal, gradient: 'from-orange-600 to-orange-700', border: 'border-orange-600/30', label: 'Bronze' },
  distinction: { icon: Star, gradient: 'from-blue-400 to-cyan-400', border: 'border-blue-400/30', label: 'Distinction' },
  merit: { icon: Award, gradient: 'from-green-400 to-emerald-400', border: 'border-green-400/30', label: 'Merit' },
  special: { icon: Sparkles, gradient: 'from-purple-400 to-pink-400', border: 'border-purple-400/30', label: 'Special' },
};

const AchievementCard: React.FC<{ achievement: Achievement; index: number }> = ({ achievement, index }) => {
  const config = typeConfig[achievement.type];
  const Icon = config.icon;

  return (
    <div
      className={`group relative flex items-start gap-4 p-5 bg-[#141d30] rounded-2xl border border-white/5 hover:${config.border} transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5`}
    >
      {/* Medal Icon */}
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-white font-bold text-base group-hover:text-cyan-400 transition-colors">
            {achievement.title}
          </h4>
          <span className="flex-shrink-0 text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-md">
            {achievement.year}
          </span>
        </div>
        <p className="text-cyan-400/80 text-sm font-medium mt-0.5">{achievement.organisation}</p>
        <p className="text-gray-400 text-sm mt-1.5">{achievement.description}</p>
      </div>

      {/* Index Number */}
      <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[#0f1729] border border-white/10 flex items-center justify-center">
        <span className="text-xs text-gray-500 font-bold">{index + 1}</span>
      </div>
    </div>
  );
};

const AchievementsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedAchievements = showAll ? achievements : achievements.slice(0, 6);

  // Stats
  const goldCount = achievements.filter((a) => a.type === 'gold').length;
  const distinctionCount = 4;
  const totalAwards = achievements.length;

  return (
    <section id="achievements" className="py-24 bg-[#0f1729] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 text-sm font-semibold tracking-widest uppercase">Recognition</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            Awards &{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-500 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-14">
          {[
            { value: totalAwards, label: 'Total Awards', gradient: 'from-blue-500 to-cyan-500' },
            { value: goldCount + 1, label: 'National Awards', gradient: 'from-yellow-500 to-amber-500' },
            { value: distinctionCount, label: 'School Awards', gradient: 'from-purple-500 to-pink-500' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-5 bg-[#141d30] rounded-2xl border border-white/5"
            >
              <div className={`text-4xl font-extrabold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {displayedAchievements.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </div>

        {/* Show More */}
        {achievements.length > 6 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show All {achievements.length} Awards <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AchievementsSection;
