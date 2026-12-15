/**
 * Official technology logos, from Simple Icons (CC0), drawn in the current text colour.
 * Only the logos the site uses are imported, and they render on the server, so they add
 * no JavaScript. A tool without an official logo simply has no entry here.
 */
import {
  type SimpleIcon,
  siAntdesign,
  siApacheecharts,
  siDocker,
  siDuckdb,
  siFastapi,
  siGithub,
  siGithubactions,
  siNextdotjs,
  siNginx,
  siPostgresql,
  siPydantic,
  siPytest,
  siPython,
  siReact,
  siRuff,
  siUbuntu,
  siUv,
} from 'simple-icons';

const ICONS: Record<string, SimpleIcon> = Object.fromEntries(
  [
    siAntdesign,
    siApacheecharts,
    siDocker,
    siDuckdb,
    siFastapi,
    siGithub,
    siGithubactions,
    siNextdotjs,
    siNginx,
    siPostgresql,
    siPydantic,
    siPytest,
    siPython,
    siReact,
    siRuff,
    siUbuntu,
    siUv,
  ].map((icon) => [icon.slug, icon]),
);

interface BrandIconProps {
  /** A Simple Icons slug, e.g. "python". */
  slug: string;
  size?: number;
  className?: string;
}

export default function BrandIcon({ slug, size = 16, className }: BrandIconProps) {
  const icon = ICONS[slug];
  if (!icon) return null;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
