import { useEffect, useRef } from "react";

interface ProjectVideoProps {
  src: string;
  poster: string | null;
  label: string;
  className?: string;
}

/** Muted looping clip. It starts by itself unless the visitor asked for less motion. */
const ProjectVideo = ({ src, poster, label, className }: ProjectVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React does not write the muted attribute, and browsers block autoplay with sound.
    video.muted = true;
    // Autoplay can still be refused (iOS Low Power Mode): the poster and the controls stay.
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster ?? undefined}
      className={className}
      aria-label={label}
      preload='metadata'
      width={1600}
      height={900}
      muted
      loop
      playsInline
      controls
    />
  );
};

export default ProjectVideo;
