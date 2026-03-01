import React, { useState, useEffect, useRef } from 'react';
import { FlaskConical, Gauge, Trophy, BookOpen, Users, Cpu } from 'lucide-react';

interface StatItem {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  gradient: string;
}

const stats: StatItem[] = [
  { icon: FlaskConical, value: 4, suffix: ' years+', label: 'STEM Experience', gradient: 'from-blue-500 to-cyan-500' },
  { icon: Trophy, value: 10, suffix: '+', label: 'Awards Won', gradient: 'from-yellow-500 to-amber-500' },
  { icon: Gauge, value: 20, suffix: '+', label: 'Completed Projects', gradient: 'from-green-500 to-emerald-500' },
  { icon: BookOpen, value: 6, suffix: '+', label: 'Competitions', gradient: 'from-purple-500 to-pink-500' },
  { icon: Users, value: 5, suffix: ' years+', label: 'Leadership Experience', gradient: 'from-red-500 to-rose-500' },
  { icon: Cpu, value: 3, suffix: '', label: 'Technologies Mastered', gradient: 'from-orange-500 to-yellow-500' },
];

const useCountUp = (end: number, duration: number, start: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return count;
};

const StatCard: React.FC<{ stat: StatItem; animate: boolean }> = ({ stat, animate }) => {
  const count = useCountUp(stat.value, 2000, animate);
  const Icon = stat.icon;

  const formatNumber = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
    return n.toString();
  };

  return (
    <div className="text-center group">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-4xl font-extrabold text-white mb-1">
        {formatNumber(count)}{stat.suffix}
      </div>
      <div className="text-gray-400 text-sm">{stat.label}</div>
    </div>
  );
};

const StatsSection: React.FC = () => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 bg-[#0f1729] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
