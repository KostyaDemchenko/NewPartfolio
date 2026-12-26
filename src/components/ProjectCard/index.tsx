import React from "react";
import TechIcon from "@/src/components/TechIcon";
import type { Project } from "@/src/types/project";

import "./style.scss";

const MAX_CARD_TAGS = 3;
// Narrow cards hide the third tag (container query in style.scss), so the counter stays on the same row.
const NARROW_CARD_TAGS = 2;

interface ProjectCardProps {
  project: Project;
  highlightedTech?: string[];
  onOpen: (trigger: HTMLElement) => void;
}

export const ProjectImage = ({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string | null;
  alt: string;
  className?: string;
  eager?: boolean;
}) =>
  src ? (
    // Sanity already serves a resized WebP/AVIF (proxied through /cms-images), so a plain <img> is enough.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding='async'
    />
  ) : (
    <div className={`image-placeholder ${className ?? ""}`} aria-hidden='true'>
      <i className='ri-code-s-slash-line'></i>
    </div>
  );

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  highlightedTech = [],
  onOpen,
}) => {
  const { name, type, image, description, dateLabel, technologies, source } = project;

  const isHighlighted = (slug: string) => highlightedTech.includes(slug);

  // Keep the cards compact: show a few tags (filtered ones first) and a counter.
  const cardTech = [...technologies].sort(
    (a, b) => Number(isHighlighted(b.slug)) - Number(isHighlighted(a.slug))
  );
  const visibleTech = cardTech.slice(0, MAX_CARD_TAGS);
  const counters = [
    { fit: "wide", hidden: cardTech.slice(MAX_CARD_TAGS) },
    { fit: "narrow", hidden: cardTech.slice(NARROW_CARD_TAGS) },
  ];

  return (
    <article className='project-card'>
      <h3 className='project-name'>
        {/* The button is stretched over the whole card, so a click anywhere opens the details. */}
        <button
          type='button'
          className='project-open'
          aria-haspopup='dialog'
          onClick={(event) => onOpen(event.currentTarget)}
        >
          {name}
        </button>{" "}
        <span className='project-type grey'>// {type}</span>
      </h3>

      <div className='project-card-body' data-ascii='surface'>
        <div className='project-image'>
          <ProjectImage src={image} alt={`${name} preview`} />
        </div>

        <div className='project-box'>
          <p className='project-description'>{description}</p>
          <ul className='project-technologies' aria-label='Technologies'>
            {visibleTech.map((tech) => (
              <li
                key={tech.slug}
                className={`tech-tag ${isHighlighted(tech.slug) ? "highlighted" : ""}`}
              >
                <TechIcon slug={tech.slug} fallback={tech.icon} />
                {tech.name}
              </li>
            ))}
            {counters.map(
              ({ fit, hidden }) =>
                hidden.length > 0 && (
                  <li
                    key={fit}
                    className={`tech-tag more ${fit}`}
                    title={hidden.map((t) => t.name).join(", ")}
                  >
                    +{hidden.length}
                  </li>
                )
            )}
          </ul>
          <div className='project-meta'>
            <span className='project-date'>{dateLabel}</span>
            <span className='project-more' aria-hidden='true'>
              _details <i className='ri-arrow-right-line'></i>
            </span>
            {source && (
              <a
                href={source}
                target='_blank'
                rel='noopener noreferrer'
                className='open-project-button'
                aria-label={`Open ${name} in a new tab`}
                title='Open the project'
                data-ascii='fade'
              >
                <i className='ri-arrow-right-up-line' aria-hidden='true'></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
