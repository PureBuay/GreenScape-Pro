'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import AnimatedFade from '@/components/AnimatedFade';
import AnimatedStagger from '@/components/AnimatedStagger';
import projectsData from '@/data/projects.json';
import { 
  Sparkles, 
  Filter,
  Grid3x3,
  LayoutGrid,
  Search,
  ArrowRight
} from 'lucide-react';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects', count: projectsData.length },
    { 
      id: 'residential', 
      label: 'Residential',
      count: projectsData.filter(p => p.tags.includes('residential')).length
    },
    { 
      id: 'commercial', 
      label: 'Commercial',
      count: projectsData.filter(p => p.tags.includes('commercial')).length
    },
    { 
      id: 'maintenance', 
      label: 'Maintenance',
      count: projectsData.filter(p => p.tags.includes('maintenance')).length
    },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(project => project.tags.includes(activeFilter));

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - Modern Gradient Design */}
      <section className="relative py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-primary via-primary-dark to-primary text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 border-2 border-white/20 rounded-lg rotate-12 animate-float" />
          <div className="absolute bottom-32 right-20 w-16 h-16 border-2 border-white/20 rounded-full animate-float-delayed" />
          <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/10 rounded-lg rotate-45 animate-float-slow" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium">
              <LayoutGrid className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Our Portfolio</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 px-4">
              Transformative Landscape Projects
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed px-4">
              Explore our portfolio of exceptional outdoor transformations
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-12 mt-8 sm:mt-12">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">{projectsData.length}+</div>
                <div className="text-xs sm:text-sm opacity-80">Completed Projects</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">98%</div>
                <div className="text-xs sm:text-sm opacity-80">Client Satisfaction</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">15+</div>
                <div className="text-xs sm:text-sm opacity-80">Years Experience</div>
              </div>
            </div>
          </AnimatedFade>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Filter Section - Modern Pills Design */}
          <AnimatedFade className="mb-10 sm:mb-12 lg:mb-16">
            {/* Filter Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6 sm:mb-8 gap-4">
              <div className="text-center sm:text-left">
                <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2">
                  Browse Our Work
                </h2>
                <p className="text-sm sm:text-base text-text-light dark:text-muted">
                  Showing {filteredProjects.length} of {projectsData.length} projects
                </p>
              </div>

              {/* Filter Icon Badge - Desktop Only */}
              <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700">
                <Filter className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Filter by category</span>
              </div>
            </div>

            {/* Filter Buttons - Modern Pill Style */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4 p-2">
              {filters.map((filter, index) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`group relative px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 transform hover:scale-105 ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/30'
                      : 'bg-white dark:bg-gray-800 text-text dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                  aria-pressed={activeFilter === filter.id}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <span className="flex items-center gap-2">
                    {filter.label}
                    {/* Count Badge */}
                    <span className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-text-light dark:text-gray-400'
                    }`}>
                      {filter.count}
                    </span>
                  </span>

                  {/* Active Indicator */}
                  {activeFilter === filter.id && (
                    <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                  )}
                </button>
              ))}
            </div>
          </AnimatedFade>

          {/* Projects Grid - Animated Transitions */}
          {filteredProjects.length > 0 ? (
            <AnimatedStagger 
              key={activeFilter}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="animate-scale-in"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'both'
                  }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </AnimatedStagger>
          ) : (
            /* Empty State */
            <div className="text-center py-16 sm:py-20 lg:py-24">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 rounded-full bg-gray-100 dark:bg-gray-800">
                <Search className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold mb-3">
                No Projects Found
              </h3>
              <p className="text-base sm:text-lg text-text-light dark:text-muted mb-6 max-w-md mx-auto px-4">
                We couldn't find any projects in this category. Try selecting a different filter.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dark transition-colors"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-accent via-accent-dark to-accent text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative z-10">
          <AnimatedFade>
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 sm:mb-8 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2} />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 leading-tight px-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed px-4">
              Let's transform your outdoor space into something extraordinary. Get in touch for a free consultation.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <button className="w-full sm:w-auto group px-6 sm:px-8 py-3 sm:py-4 bg-white text-accent rounded-full font-semibold text-base sm:text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl">
                <span className="flex items-center justify-center gap-2">
                  Start Your Project
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="w-full sm:w-auto group px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white rounded-full font-semibold text-base sm:text-lg hover:bg-white/10 hover:scale-105 transition-all duration-300">
                <span className="flex items-center justify-center gap-2">
                  <Grid3x3 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  View Services
                </span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-white/20">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>
          </AnimatedFade>
        </div>
      </section>
    </div>
  );
}
