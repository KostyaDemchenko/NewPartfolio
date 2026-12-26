import { useEffect, type CSSProperties } from "react";
import { AsciiReveal } from "ascii-reveal";

import { ProjectImage } from "@/src/components/ProjectCard";
import ProjectVideo from "@/src/components/ProjectVideo";
import TechIcon from "@/src/components/TechIcon";
import type { Project } from "@/src/types/project";
import { typeLabel } from "@/src/utils/projectFilters";

import "./style.scss";

interface ProjectDetailsProps {
  project: Project;
  index: number;
  total: number;
  prev: Project;
  next: Project;
  onNavigate: (step: -1 | 1) => void;
  onClose: () => void;
}

const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const ProjectDetails = ({
  project,
  index,
  total,
  prev,
  next,
  onNavigate,
  onClose,
}: ProjectDetailsProps) => {
  const { name, type, image, video, description, dateLabel, technologies, source } = project;
  const canNavigate = total > 1;

  // Arrow keys flip through the projects, unless focus is in a text field or on a clip (they seek there).
  useEffect(() => {
    if (!canNavigate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const { target } = event;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowLeft") onNavigate(-1);
      if (event.key === "ArrowRight") onNavigate(1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [canNavigate, onNavigate]);

  return (
    <div className='project-details'>
      <div className='details-bar'>
        <p className='details-path'>
          <i className='ri-folder-3-line' aria-hidden='true' />
          <span className='grey'>projects /</span> {name}
        </p>
        <div className='details-controls'>
          {canNavigate && (
            <>
              <span className='details-counter'>
                {index + 1} / {total}
              </span>
              <button
                type='button'
                className='details-icon-button'
                onClick={() => onNavigate(-1)}
                aria-label={`Previous project: ${prev.name}`}
                title='Previous (←)'
              >
                <i className='ri-arrow-left-s-line' aria-hidden='true' />
              </button>
              <button
                type='button'
                className='details-icon-button'
                onClick={() => onNavigate(1)}
                aria-label={`Next project: ${next.name}`}
                title='Next (→)'
              >
                <i className='ri-arrow-right-s-line' aria-hidden='true' />
              </button>
            </>
          )}
          <button
            type='button'
            className='details-icon-button close'
            onClick={onClose}
            aria-label='Close'
            title='Close (Esc)'
          >
            <i className='ri-close-large-line' aria-hidden='true' />
          </button>
        </div>
      </div>

      {/* Keyed by project, so switching projects decodes the new one in from the pointer. */}
      <AsciiReveal key={project.id} className='details-body' preset='decode' origin='pointer'>
        <div
          className='details-media'
          style={image && !video ? ({ "--cover": `url("${image}")` } as CSSProperties) : undefined}
        >
          {video ? (
            <ProjectVideo src={video} poster={image} label={`${name} preview`} className='details-image' />
          ) : (
            <ProjectImage src={image} alt={`${name} preview`} className='details-image' eager />
          )}
        </div>

        <div className='details-grid'>
          <div className='details-main'>
            <h2 className='details-title'>
              {name} <span className='details-type'>// {type}</span>
            </h2>
            <p className='details-description'>{description}</p>
          </div>

          <aside className='details-aside'>
            <dl className='details-meta'>
              <div>
                <dt>// date</dt>
                <dd>{dateLabel}</dd>
              </div>
              <div>
                <dt>// type</dt>
                <dd>{typeLabel(type)}</dd>
              </div>
              {source && (
                <div>
                  <dt>// link</dt>
                  <dd className='details-host'>{hostOf(source)}</dd>
                </div>
              )}
            </dl>

            <div className='details-stack'>
              <p className='details-label'>// stack</p>
              <ul className='details-tags'>
                {technologies.map((tech) => (
                  <li key={tech.slug} className='details-tag' data-ascii='fade'>
                    <TechIcon slug={tech.slug} fallback={tech.icon} />
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>

            {source && (
              <a
                href={source}
                target='_blank'
                rel='noopener noreferrer'
                className='details-cta'
                data-ascii='fade'
              >
                _open-project <i className='ri-arrow-right-up-line' aria-hidden='true' />
              </a>
            )}
          </aside>
        </div>
      </AsciiReveal>

      {canNavigate && (
        <div className='details-footer'>
          <button type='button' className='details-nav' onClick={() => onNavigate(-1)}>
            <i className='ri-arrow-left-line' aria-hidden='true' />
            <span>
              <span className='details-nav-label'>prev</span>
              <span className='details-nav-name'>{prev.name}</span>
            </span>
          </button>
          <button type='button' className='details-nav next' onClick={() => onNavigate(1)}>
            <span>
              <span className='details-nav-label'>next</span>
              <span className='details-nav-name'>{next.name}</span>
            </span>
            <i className='ri-arrow-right-line' aria-hidden='true' />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
