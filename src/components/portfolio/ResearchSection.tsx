import React, { useState } from 'react';
import { FileText, ExternalLink, Calendar, Building2, ChevronRight } from 'lucide-react';

interface Publication {
  id: number;
  title: string;
  journal: string;
  year: string;
  type: 'paper' | 'poster' | 'presentation';
  abstract: string;
  coAuthors?: string;
  link?: string;
}

const publications: Publication[] = [
  {
    id: 1,
    title: 'Urban Heat Island Effects in Singapore: A Multi-District Temperature Analysis',
    journal: 'Young Scientists Journal Singapore',
    year: '2024',
    type: 'paper',
    abstract: 'This study investigates the urban heat island phenomenon across five districts in Singapore using a network of 20 temperature sensors. Results show significant temperature differentials of up to 4.2°C between urban centres and green spaces, with implications for urban planning and vertical garden implementation.',
    coAuthors: 'Ethan Chen Wei, Dr. Sarah Tan',
  },
  {
    id: 2,
    title: 'Microplastic Contamination in Singapore Coastal Marine Organisms',
    journal: 'Youth Science Conference 2025',
    year: '2025',
    type: 'poster',
    abstract: 'An investigation into microplastic contamination levels in marine organisms collected from 8 coastal locations in Singapore. Microscopy analysis identified 12 distinct types of microplastics, with fibres being the most prevalent at 47% of total particles found.',
    coAuthors: 'Ethan Chen Wei, Prof. Chen Wei (NUS)',
  },
  {
    id: 3,
    title: 'Machine Learning Approaches to Weather Prediction in Tropical Climates',
    journal: 'School Science Symposium 2025',
    year: '2025',
    type: 'presentation',
    abstract: 'A comparative study of Random Forest and Support Vector Machine models for predicting daily weather patterns in Singapore using 5 years of NEA meteorological data. The Random Forest model achieved 87% accuracy in predicting rainfall occurrence.',
  },
  {
    id: 4,
    title: 'Fractal Geometry in Nature: Mathematical Modelling and Visualisation',
    journal: 'Mathematics Research Paper (School)',
    year: '2024',
    type: 'paper',
    abstract: 'A 20-page research paper exploring the mathematical foundations of fractal geometry, including Mandelbrot and Julia sets. Interactive Python visualisations were created to demonstrate self-similarity and fractal dimension concepts.',
  },
  {
    id: 5,
    title: 'Autonomous Navigation Using PID Control: Design and Implementation',
    journal: 'Singapore Robotics Olympiad Technical Report',
    year: '2025',
    type: 'paper',
    abstract: 'Technical documentation of the design, implementation, and testing of a PID-controlled autonomous line-following robot. The paper details sensor calibration, PID tuning methodology, and performance metrics achieving 98% path completion.',
  },
];

const typeConfig: Record<string, { label: string; color: string }> = {
  paper: { label: 'Research Paper', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  poster: { label: 'Research Poster', color: 'bg-green-500/20 text-green-300 border-green-500/30' },
  presentation: { label: 'Presentation', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
};

const ResearchSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#0f1729] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Research</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            Publications &{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Research
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            My research work spans environmental science, data science, mathematics, and robotics engineering.
          </p>
        </div>

        {/* Publications List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {publications.map((pub) => {
            const isExpanded = expandedId === pub.id;
            const typeInfo = typeConfig[pub.type];

            return (
              <div
                key={pub.id}
                className={`bg-[#141d30] rounded-2xl border transition-all duration-300 ${
                  isExpanded ? 'border-cyan-400/30 shadow-lg shadow-cyan-500/5' : 'border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                  className="w-full text-left p-6 flex items-start gap-4"
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mt-0.5">
                    <FileText className="w-5 h-5 text-cyan-400" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500 text-xs">
                        <Calendar className="w-3 h-3" />
                        {pub.year}
                      </span>
                    </div>
                    <h4 className="text-white font-bold text-base mb-1 pr-8">{pub.title}</h4>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {pub.journal}
                    </p>
                  </div>

                  {/* Expand Icon */}
                  <ChevronRight
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 mt-1 ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-6 pb-6 pl-[4.5rem]">
                    <div className="border-t border-white/5 pt-4 space-y-3">
                      <div>
                        <h5 className="text-gray-300 text-sm font-semibold mb-1">Abstract</h5>
                        <p className="text-gray-400 text-sm leading-relaxed">{pub.abstract}</p>
                      </div>
                      {pub.coAuthors && (
                        <div>
                          <h5 className="text-gray-300 text-sm font-semibold mb-1">Authors</h5>
                          <p className="text-gray-400 text-sm">{pub.coAuthors}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
