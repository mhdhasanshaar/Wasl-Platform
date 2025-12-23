import React, { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../constants';
import { Project, ProjectCategory } from '../types';
import { Filter } from 'lucide-react';
import { DonationModal } from '../components/DonationModal';
import { useLanguage } from '../context/LanguageContext';

export const ProjectsPage: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>(ProjectCategory.ALL);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === ProjectCategory.ALL 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory || (activeCategory === ProjectCategory.URGENT && p.isUrgent));

  const categories = Object.values(ProjectCategory);

  const getCatLabel = (cat: string) => {
    if (language === 'ar') return cat;
    switch(cat) {
      case ProjectCategory.ALL: return 'All';
      case ProjectCategory.HEALTH: return 'Health';
      case ProjectCategory.EDUCATION: return 'Education';
      case ProjectCategory.SHELTER: return 'Shelter';
      case ProjectCategory.FOOD: return 'Food';
      case ProjectCategory.URGENT: return 'Urgent';
      default: return cat;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">{t('projects_title')}</h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-cairo">
            {t('projects_subtitle')}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <div className={`flex items-center gap-2 text-slate-500 ${isRtl ? 'ml-4' : 'mr-4'}`}>
            <Filter size={20} />
            <span className="font-bold">{t('projects_filter_by')}</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-bold transition-all ${
                activeCategory === cat 
                  ? cat === ProjectCategory.URGENT 
                    ? 'bg-red-600 text-white shadow-red-200 shadow-lg'
                    : 'bg-brand-blue text-white shadow-blue-200 shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {getCatLabel(cat)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onDonate={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg font-cairo">{t('projects_no_results')}</p>
          </div>
        )}

        <DonationModal 
          isOpen={!!selectedProject} 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      </div>
    </div>
  );
};