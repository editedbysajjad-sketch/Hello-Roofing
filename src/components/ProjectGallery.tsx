import { useEffect, useState } from "react";
import { ArrowRight, Home, MapPin, X } from "lucide-react";
import { DALLAS_PROJECTS } from "../data/projects";
import {
  filterProjectsByCategory,
  type ProjectCategory,
  type ProjectItem,
  type ServiceOption,
} from "../utils/leadForm";

const CATEGORIES: readonly ProjectCategory[] = [
  "All Work",
  "Shingle & Slate",
  "Tile Roofing",
  "Patio Covers",
];

interface ProjectGalleryProps {
  onRequestEstimate: (service?: ServiceOption) => void;
}

export function ProjectGallery({ onRequestEstimate }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Work");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjectsByCategory(
    DALLAS_PROJECTS,
    activeCategory
  );

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0266B3]">
              Recent Dallas &amp; Oak Cliff Work
            </p>
            <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
              Real Roofs Installed &amp; Repaired by Our Local Crew
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every photo below is from a real North Texas home—no stock photos.
              Click any project to see job details.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0266B3] sm:text-sm ${
                    isActive
                      ? "bg-[#0266B3] text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0B2545]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp 4-Column Jobsite Photo Grid */}
        <div
          data-testid="project-gallery-grid"
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View project details for ${project.title} in ${project.neighborhood}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0266B3]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B2545]">
                {brokenImages[project.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0B2545] px-4 text-center text-slate-300">
                    <Home className="h-6 w-6 text-[#0266B3]" aria-hidden="true" />
                    <span className="text-xs font-medium">{project.title}</span>
                  </div>
                ) : (
                  <img
                    src={project.imageSrc}
                    alt={project.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(project.id)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {project.neighborhood} · {project.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0B2545] transition-colors group-hover:text-[#0266B3]">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {project.scope}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#0266B3]" aria-hidden="true" />
                  <span>
                    {selectedProject.neighborhood}, TX · {selectedProject.category}
                  </span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 text-lg font-bold text-[#0B2545]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0266B3]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#0B2545]">
              <img
                src={selectedProject.imageSrc}
                alt={selectedProject.alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-80 w-full object-contain"
              />
            </div>

            <div className="p-5">
              <p className="text-sm leading-relaxed text-slate-700">
                {selectedProject.scope}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[42px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const serviceMap: Record<
                      ProjectItem["category"],
                      ServiceOption
                    > = {
                      "Shingle & Slate": "Full Roof Replacement",
                      "Tile Roofing": "Full Roof Replacement",
                      "Patio Covers": "Gutters / Other",
                    };
                    const preselect = serviceMap[selectedProject.category];
                    setSelectedProject(null);
                    onRequestEstimate(preselect);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
