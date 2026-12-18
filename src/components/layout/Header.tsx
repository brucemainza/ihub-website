'use client';

import { useEffect, useRef, useState } from 'react';
import ArrowIcon from '@/components/ui/ArrowIcon';
import BrandMark from '@/components/ui/BrandMark';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import SmartLink from '@/components/ui/SmartLink';
import type { DomainColour, NavLink } from '@/types/content';
import styles from './Header.module.css';

export interface MenuDomain {
  slug: string;
  name: string;
  colour: DomainColour;
  icon: DataIconName;
}

interface HeaderProps {
  links: NavLink[];
  action: NavLink;
  domains: MenuDomain[];
}

/**
 * Fixed header. Transparent over the hero; once the page scrolls it narrows into a dark bar.
 * "Domains" opens a panel of the data domains. Below 768px everything moves into a
 * full-screen menu.
 */
export default function Header({ links, action, domains }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      setPanel(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  useEffect(() => {
    if (!panel) return;
    const outside = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setPanel(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [panel]);

  return (
    <header className={styles.header}>
      <div className={styles.bar} data-scrolled={scrolled || open}>
        <a href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className="sr-only">IDA, iHub Dynamic Analytics, home</span>
          <BrandMark />
        </a>

        <nav className={styles.nav} aria-label="Main">
          <div
            ref={panelRef}
            className={styles.menuGroup}
            onMouseEnter={() => setPanel(true)}
            onMouseLeave={() => setPanel(false)}
          >
            <button
              type="button"
              className={styles.navLink}
              aria-expanded={panel}
              aria-controls="domains-panel"
              onClick={() => setPanel((value) => !value)}
            >
              Domains
              <ArrowIcon direction="down" size={10} className={styles.chevron} />
              <span className={styles.underline} aria-hidden="true" />
            </button>
            <div id="domains-panel" className={styles.panel} data-open={panel}>
              <ul>
                {domains.map((domain) => (
                  <li key={domain.slug}>
                    <a
                      href={`/${domain.slug}`}
                      className={styles.panelLink}
                      style={{ '--c': `var(--c-${domain.colour})` } as React.CSSProperties}
                      onClick={() => setPanel(false)}
                    >
                      <DataIcon name={domain.icon} size={16} className={styles.panelIcon} />
                      <span className={styles.panelName}>{domain.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {links.map((link) => (
            <SmartLink key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
              <span className={styles.underline} aria-hidden="true" />
            </SmartLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="/present" className={styles.present} title="Presentation mode (desktop only)">
            <DataIcon name="steps" size={14} />
            <span>Present</span>
          </a>
          <SmartLink href={action.href} className={styles.cta}>
            <span>{action.label}</span>
            <ArrowIcon direction="up-right" size={12} />
          </SmartLink>
          <button
            type="button"
            className={styles.toggle}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={styles.toggleLine} data-open={open} />
            <span className={styles.toggleLine} data-open={open} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.menu} data-open={open} hidden={!open}>
        <nav aria-label="Mobile" className="container">
          <span className="label">Data domains</span>
          <ol className={styles.menuList}>
            {domains.map((domain) => (
              <li key={domain.slug}>
                <a
                  href={`/${domain.slug}`}
                  className={styles.menuLink}
                  style={{ '--c': `var(--c-${domain.colour})` } as React.CSSProperties}
                  onClick={() => setOpen(false)}
                >
                  <DataIcon name={domain.icon} size={18} className={styles.panelIcon} />
                  {domain.name}
                </a>
              </li>
            ))}
          </ol>
          <ol className={styles.menuSmall}>
            {[...links, action].map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  );
}
