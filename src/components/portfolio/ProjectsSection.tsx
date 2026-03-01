import React, { useState, useMemo } from 'react';
import { projects, Project, ProjectCategory } from '@/data/portfolioData';
import { X, ExternalLink, Award, Calendar, Tag } from 'lucide-react';

const categories: ProjectCategory[] = ['All','Leadership', 'Science', 'Technology', 'Engineering', 'Mathematics'];

const categoryColors: Record<string, string> = {
  Science: 'from-purple-500 to-pink-500',
  Technology: 'from-blue-500 to-cyan-500',
  Engineering: 'from-green-500 to-emerald-500',
  Mathematics: 'from-orange-500 to-yellow-500',
};

const categoryBadgeColors: Record<string, string> = {
  Science: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Technology: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Engineering: 'bg-green-500/20 text-green-300 border-green-500/30',
  Mathematics: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
};

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => (
  <div
    onClick={onClick}
    className="group cursor-pointer bg-[#141d30] rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 hover:-translate-y-1"
  >
    <div className="relative overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141d30] via-transparent to-transparent opacity-60" />
      <div className="absolute top-3 left-3">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryBadgeColors[project.category]}`}>
          {project.category}
        </span>
      </div>
      <div className="absolute top-3 right-3">
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-black/40 text-gray-200 backdrop-blur-sm">
          {project.year}
        </span>
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-gray-400 border border-white/5"
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 3 && (
          <span className="px-2.5 py-1 text-xs text-gray-500">+{project.tags.length - 3}</span>
        )}
      </div>
    </div>
  </div>
);

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
    <div
      className="relative bg-[#141d30] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-white hover:bg-black/70 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Image */}
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full aspect-video object-cover rounded-t-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141d30] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-8 -mt-12 relative">
        <div className="flex items-center gap-3 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryBadgeColors[project.category]}`}>
            {project.category}
          </span>
          <span className="flex items-center gap-1 text-gray-400 text-sm">
            <Calendar className="w-3.5 h-3.5" />
            {project.year}
          </span>
        </div>

        <h2 className="text-3xl font-bold text-white mb-4">{project.title}</h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">{project.description}</p>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              Project Details
            </h4>
            <p className="text-gray-400 leading-relaxed">{project.details}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              Outcome & Recognition
            </h4>
            <p className="text-cyan-400 font-medium">{project.outcome}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-green-400" />
              Technologies & Skills Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-white/5 rounded-lg text-sm text-gray-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 bg-[#0a0f1e] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">Portfolio</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
            Achievements{' '}

          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A showcase of my hands-on STEM projects spanning science, technology, engineering, and mathematics.
            Click on any project to learn more.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-1.5 text-xs opacity-60">
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/25 transition-all"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default ProjectsSection;
