import React, { useCallback, useRef, useState } from "react";
import { AsciiReveal } from "ascii-reveal";

import Modal from "@/src/components/Modal";
import ProjectCard from "@/src/components/ProjectCard";
import ProjectDetails from "@/src/components/ProjectDetails";
import type { Project } from "@/src/types/project";

import "./style.scss";

interface ProjectsContainerProps {
  projects: Project[];
  highlightedTech?: string[];
  onClearFilters?: () => void;
}

const PROJECTS_PER_PAGE = 9;

const ProjectsContainer: React.FC<ProjectsContainerProps> = ({
  projects,
  highlightedTech = [],
  onClearFilters,
}) => {
  // The parent remounts this component when filters change, so the page resets to 1
  // and the grid decodes in again.
  const [currentPage, setCurrentPage] = useState(1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const page = Math.min(currentPage, Math.max(totalPages, 1));
  const firstIndex = (page - 1) * PROJECTS_PER_PAGE;
  const currentProjects = projects.slice(firstIndex, page * PROJECTS_PER_PAGE);

  const goToPage = (next: number) => {
    setCurrentPage(next);
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeDetails = useCallback(() => setOpenIndex(null), []);
  // Keep showing the last project while the modal fades out.
  const shownIndexRef = useRef<number | null>(null);
  if (openIndex !== null) shownIndexRef.current = openIndex;
  const shownIndex = shownIndexRef.current;
  const shownProject = shownIndex === null ? null : projects[shownIndex];

  if (projects.length === 0) {
    return (
      <div className='projects-container empty'>
        <p className='no-projects'>// no projects match these filters</p>
        {onClearFilters && (
          <button type='button' className='no-projects-clear' onClick={onClearFilters}>
            _clear-filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className='projects-container' ref={containerRef}>
      {/* Remounting per page replays the decode wave for the new cards. */}
      <AsciiReveal key={page} className='projects-grid' preset='decode' origin='top-left'>
        {currentProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            highlightedTech={highlightedTech}
            onOpen={(trigger) => {
              triggerRef.current = trigger;
              setOpenIndex(firstIndex + index);
            }}
          />
        ))}
      </AsciiReveal>

      {totalPages > 1 && (
        <nav className='pagination' aria-label='Projects pages'>
          {Array.from({ length: totalPages }, (_, index) => {
            const number = index + 1;
            return (
              <button
                key={number}
                type='button'
                className={`pagination-button ${number === page ? "active" : ""}`}
                aria-current={number === page ? "page" : undefined}
                onClick={() => goToPage(number)}
              >
                {number}
              </button>
            );
          })}
        </nav>
      )}

      <Modal
        isOpen={openIndex !== null}
        onClose={closeDetails}
        label={shownProject?.name}
        returnFocusTo={triggerRef}
      >
        {shownProject && shownIndex !== null && (
          <ProjectDetails
            project={shownProject}
            index={shownIndex}
            total={projects.length}
            prev={projects[(shownIndex - 1 + projects.length) % projects.length]}
            next={projects[(shownIndex + 1) % projects.length]}
            onNavigate={(step) =>
              setOpenIndex((projects.length + shownIndex + step) % projects.length)
            }
            onClose={closeDetails}
          />
        )}
      </Modal>
    </div>
  );
};

export default ProjectsContainer;
