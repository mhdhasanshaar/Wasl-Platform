import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { StatsSection } from '../components/StatsSection';
import { ProjectCard } from '../components/ProjectCard';
import { Features } from '../components/Features';
import { ImpactStory } from '../components/ImpactStory';
import { OneDollarSection } from '../components/OneDollarSection';
import { FEATURED_PROJECTS } from '../constants';
import { Button } from '../components/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DonationModal } from '../components/DonationModal';
import { Project } from '../types';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { t, isRtl } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
        <Hero />
        <StatsSection />

        <section id="projects" className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className={`flex flex-col md:flex-row justify-between items-end mb-12 ${isRtl ? '' : 'flex-row-reverse'}`}>
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">{t('projects_title')}</h2>
                <p className="text-slate-500 font-cairo">{t('projects_subtitle')}</p>
              </div>
              <Button 
                variant="ghost" 
                onClick={() => navigate('/projects')}
                className="hidden md:flex items-center gap-2 mt-4 md:mt-0 text-brand-blue hover:bg-blue-50 group"
              >
                {t('projects_view_all')}
                {isRtl ? <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> : <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {FEATURED_PROJECTS.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index}
                onDonate={(p) => setSelectedProject(p)}
              />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
             <Button variant="outline" fullWidth onClick={() => navigate('/projects')}>{t('projects_view_all')}</Button>
          </div>
        </section>

        <OneDollarSection />
        <Features />
        <Reveal>
            <ImpactStory />
        </Reveal>

        <DonationModal 
          isOpen={!!selectedProject} 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
    </>
  );
};