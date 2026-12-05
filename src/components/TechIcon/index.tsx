import { TECH_LOGOS } from "@/src/data/techLogos";

import "./style.scss";

interface TechIconProps {
  slug: string;
  /** Remix Icon class from the CMS, used when there is no brand logo. */
  fallback?: string | null;
  className?: string;
}

// Different names for the same logo (CMS tags and CV skills spell them differently).
const ALIASES: Record<string, string> = {
  vue3: "vue",
  angular21: "angular",
  nxmonorepo: "nx",
  githubactionscicd: "githubactions",
  cloudflared1: "cloudflare",
};

// Remix icons for things without a brand logo. They win over the CMS icon,
// which was misleading for WebSockets and is missing on the CV page.
const REMIX_ICONS: Record<string, string> = {
  websockets: "ri-arrow-left-right-line",
  canvas2d: "ri-artboard-line",
  webaudioapi: "ri-sound-module-line",
  webanimationsapi: "ri-magic-line",
};

export const hasTechIcon = (slug: string) => {
  const key = ALIASES[slug] ?? slug;
  return TECH_LOGOS.has(key) || key in REMIX_ICONS;
};

/** Brand logo from the sprite when we have one, otherwise a Remix icon. */
const TechIcon = ({ slug, fallback, className = "" }: TechIconProps) => {
  const key = ALIASES[slug] ?? slug;
  if (TECH_LOGOS.has(key)) {
    return (
      <svg className={`tech-icon ${className}`} aria-hidden='true' focusable='false'>
        <use href={`/icons/tech.svg#${key}`} />
      </svg>
    );
  }
  const icon = REMIX_ICONS[key] ?? fallback;
  if (!icon) return null;
  return <i className={`tech-icon ${icon} ${className}`} aria-hidden='true' />;
};

export default TechIcon;
