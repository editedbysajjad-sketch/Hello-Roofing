import React, { useEffect, useState } from 'react';
import { ArrowRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/business';
import { filterProjectsByCategory } from '../utils/estimateForm';
import { RoofImage } from './RoofImage';

interface ProjectGallerySectionProps {
  onSelectService: (serviceName: string) => void;
}

const CATEGORY_TO_SERVICE: Record<Exclude<GalleryCategory, 'All'>, string> = {
  'Shingle Replacement': 'Roof Replacement',
  'New Construction': 'New Roof Installation',
  'Active Installations': 'Roof Replacement',
  'Residential & Commercial': 'New Roof Installation',
};

export const ProjectGallerySection: React.FC<ProjectGallerySectionProps> = ({
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedProject, setSelectedProject] = useState<GalleryItem | null>(null);

  const visibleItems = filterProjectsByCategory(GALLERY_ITEMS, activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-sm font-semibold text-gold-700">Completed &amp; Active Work</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Our Roofing Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Real roofs installed and replaced by Troy Kusilek and the Just Roofs LLC crew across
              River Falls and the St. Croix Valley.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter roofing gallery by category"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-surface border border-slate-200 rounded-md self-start xl:self-auto shrink-0 overflow-x-auto max-w-full"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-10 ${
                    isActive
                      ? 'bg-navy-900 text-white shadow-xs'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Project Gallery Grid */}
        <div
          data-testid="project-gallery-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-slate-200 rounded-md overflow-hidden hover:border-navy-900/35 hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(item)}
                aria-label={`Inspect ${item.title} (${item.category})`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer block focus-visible:outline-offset-[-2px]"
              >
                <RoofImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-950/85 text-white text-xs font-medium rounded-sm opacity-90 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-3.5 h-3.5 text-gold-400" />
                  <span>View Photo</span>
                </span>
              </button>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="text-gold-700 font-semibold">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.systemNote}</span>
                </div>

                <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-navy-900 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/75 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-md border border-slate-200 max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-gold-700">
                  {selectedProject.category} · {selectedProject.systemNote}
                </p>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-xl font-bold text-navy-900 mt-0.5"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-600 hover:bg-surface hover:text-navy-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="aspect-[16/10] w-full bg-slate-100">
                <RoofImage
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  fallbackTitle={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <p className="text-base text-slate-700 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-surface rounded-md transition-colors cursor-pointer min-h-11"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const mappedService = CATEGORY_TO_SERVICE[selectedProject.category];
                      setSelectedProject(null);
                      onSelectService(mappedService);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-950 rounded-md transition-colors cursor-pointer min-h-11"
                  >
                    <span>Request a Similar Estimate</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
