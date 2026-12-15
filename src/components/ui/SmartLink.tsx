import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { isExternal } from '@/config/site';

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/**
 * One link component for the whole site. Outside addresses open in a new tab with safe
 * `rel` values; in-page anchors stay plain links (a static one-page site needs no router).
 */
export default function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  const external = isExternal(href) && !href.startsWith('mailto:');
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}
