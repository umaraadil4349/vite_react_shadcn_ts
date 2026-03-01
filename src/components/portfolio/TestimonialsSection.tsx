import React, { useState } from 'react';
import { testimonials } from '@/data/portfolioData';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#0f1729] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">Recommendations</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            What My{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Mentors Say
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-[#141d30] rounded-3xl border border-white/5 p-8 lg:p-12 overflow-hidden">
            {/* Decorative Quote */}
            <div className="absolute top-6 right-8 opacity-5">
              <Quote className="w-32 h-32 text-white" />
            </div>

            {/* Quote */}
            <div className="relative">
              <Quote className="w-10 h-10 text-purple-400/50 mb-6" />
              <p className="text-gray-200 text-lg lg:text-xl leading-relaxed italic mb-8">
                "{testimonials[activeIndex].quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">
                    {testimonials[activeIndex].initials}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonials[activeIndex].name}</h4>
                  <p className="text-purple-400 text-sm">{testimonials[activeIndex].role}</p>
                  <p className="text-gray-500 text-sm">{testimonials[activeIndex].organisation}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === activeIndex
                        ? 'w-8 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500'
                        : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All Testimonials Grid (smaller cards) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveIndex(i)}
              className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                i === activeIndex
                  ? 'bg-purple-500/10 border-purple-500/30'
                  : 'bg-[#141d30] border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  i === activeIndex
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                    : 'bg-white/10'
                }`}>
                  <span className={`font-bold text-sm ${i === activeIndex ? 'text-white' : 'text-gray-400'}`}>
                    {t.initials}
                  </span>
                </div>
                <div>
                  <h5 className={`font-semibold text-sm ${i === activeIndex ? 'text-white' : 'text-gray-300'}`}>
                    {t.name}
                  </h5>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
                "{t.quote.substring(0, 80)}..."
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
