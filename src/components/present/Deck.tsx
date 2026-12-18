'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ArrowIcon from '@/components/ui/ArrowIcon';
import BrandMark from '@/components/ui/BrandMark';
import Partners from '@/components/ui/Partners';
import RotatingWord from '@/components/sections/RotatingWord';
import { hero } from '@/content/home';
import type { DeckContent, DeckPart, Slide } from '@/types/presentation';
import styles from './Deck.module.css';
import Visual from './Visuals';

interface Flat {
  slide: Slide;
  part: DeckPart;
  partIndex: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The presentation mode: a full-window deck for a projector. Arrow keys, Page Up/Down
 * (clickers), Space or the buttons move between slides; F toggles full screen, N shows the
 * speaker notes, Esc leaves full screen. The slide number is kept in the address (#5), so a
 * reload stays on the same slide. Desktop only: on small screens a short note shows instead.
 */
export default function Deck({ deck }: { deck: DeckContent }) {
  const slides = useMemo<Flat[]>(
    () => deck.parts.flatMap((part, partIndex) => part.slides.map((slide) => ({ slide, part, partIndex }))),
    [deck],
  );
  const last = slides.length - 1;
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [notes, setNotes] = useState(false);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (next: number, atStep = 0) => {
      setIndex(Math.max(0, Math.min(last, next)));
      setStep(atStep);
    },
    [last],
  );

  /** Next reveals the slide's next step first; only then does it move to the next slide. */
  const forward = useCallback(() => {
    if (step < (slides[index].slide.steps ?? 0)) setStep(step + 1);
    else if (index < last) go(index + 1);
  }, [step, index, last, slides, go]);

  /** Previous takes a step back; on a slide's first step it returns to the previous slide, fully built. */
  const backward = useCallback(() => {
    if (step > 0) setStep(step - 1);
    else if (index > 0) go(index - 1, slides[index - 1].slide.steps ?? 0);
  }, [step, index, slides, go]);

  useEffect(() => {
    const fromHash = () => {
      const n = Number(window.location.hash.slice(1));
      if (n >= 1) go(n - 1);
    };
    fromHash();
    root.current?.focus();
    const onFullscreen = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreen);
    window.addEventListener('hashchange', fromHash);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreen);
      window.removeEventListener('hashchange', fromHash);
    };
  }, [go]);

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`);
  }, [index]);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else root.current?.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(event.key)) forward();
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(event.key)) backward();
      else if (event.key === 'Home') go(0);
      else if (event.key === 'End') go(last);
      else if (event.key === 'f' || event.key === 'F') toggleFull();
      else if (event.key === 'n' || event.key === 'N') setNotes((value) => !value);
      else if (['1', '2', '3'].includes(event.key)) {
        const start = slides.findIndex((item) => item.partIndex === Number(event.key) - 1);
        if (start >= 0) go(start);
      } else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [forward, backward, go, last, slides, toggleFull]);

  const { slide, part, partIndex } = slides[index];
  const centre = slide.layout === 'centre';
  const steps = slide.steps ?? 0;
  const expanded = slide.expandAt !== undefined && step >= slide.expandAt;
  const wide = slide.visual.type === 'diagram' || slide.visual.type === 'scatter';
  const partColour = { '--p': `var(--c-${part.colour})` } as React.CSSProperties;

  return (
    <>
      <div className={styles.mobile}>
        <BrandMark />
        <h1>Presentation mode is for desktop screens.</h1>
        <p>Open this page on a laptop or desktop computer to present IDA. On a phone, the website has everything.</p>
        <a href="/" className={styles.back}>
          <ArrowIcon direction="left" size={14} />
          Back to the website
        </a>
      </div>

      <div ref={root} className={styles.deck} style={partColour} tabIndex={-1} aria-roledescription="presentation" aria-label={deck.title}>
        {/* The bar stays out of sight while presenting; moving the mouse to the top brings it down. */}
        <div className={styles.reveal}>
          <header className={styles.bar}>
            <a href="/" className={styles.brand} aria-label="Leave presentation mode">
              <BrandMark />
            </a>
            <nav className={styles.parts} aria-label="Parts">
              {deck.parts.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  className={styles.part}
                  aria-current={i === partIndex}
                  style={{ '--p': `var(--c-${item.colour})` } as React.CSSProperties}
                  onClick={() => go(slides.findIndex((s) => s.partIndex === i))}
                >
                  <span>{pad(i + 1)}</span>
                  {item.title}
                  <em>{item.presenter}</em>
                </button>
              ))}
            </nav>
            <div className={styles.controls}>
              <span className={styles.counter}>
                {pad(index + 1)} / {pad(slides.length)}
              </span>
              <button type="button" className={styles.icon} onClick={backward} disabled={index === 0 && step === 0} aria-label="Previous">
                <ArrowIcon direction="left" size={18} />
              </button>
              <button type="button" className={styles.icon} onClick={forward} disabled={index === last && step >= steps} aria-label="Next">
                <ArrowIcon direction="right" size={18} />
              </button>
              <button type="button" className={styles.text} onClick={() => setNotes((value) => !value)} aria-pressed={notes}>
                Notes
              </button>
              <button type="button" className={styles.text} onClick={toggleFull} aria-pressed={full}>
                {full ? 'Exit full screen' : 'Full screen'}
              </button>
              <a href="/" className={styles.exit}>
                Exit
              </a>
            </div>
          </header>
        </div>

        <main
          className={styles.body}
          data-layout={centre ? 'centre' : wide ? 'wide' : 'split'}
          data-expanded={expanded}
          data-hero={Boolean(slide.hero)}
          key={slide.id}
        >
          <section className={styles.copy}>
            <span className={styles.kicker}>
              {slide.kicker}
              <i>· {part.presenter}</i>
            </span>
            {slide.hero ? (
              <>
                <h2 className="sr-only">
                  {slide.titleThin} {slide.titleBold}
                </h2>
                <div className={styles.hero} aria-hidden="true">
                  <span className={styles.mask}>
                    <span className={`${styles.heroLine} ${styles.heroThin}`}>
                      <RotatingWord words={hero.rotating} />
                    </span>
                  </span>
                  <span className={styles.mask}>
                    <span className={`${styles.heroLine} ${styles.heroBold}`}>{hero.titleBold}</span>
                  </span>
                </div>
              </>
            ) : (
              <h2 className={styles.title}>
                <span>{slide.titleThin}</span> <strong>{slide.titleBold}</strong>
              </h2>
            )}
            {slide.lead && <p className={styles.lead}>{slide.lead}</p>}
            {slide.points && (
              <ul className={styles.points}>
                {slide.points.map((point, i) => (
                  <li key={point} style={{ animationDelay: `${0.35 + i * 0.12}s` }}>
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {slide.id === 'title' && (
              <>
                <p className={styles.team}>
                  {deck.team.join(' · ')}
                  <span>Supervised by {deck.supervisor} · University of Zambia</span>
                </p>
                <Partners className={styles.partners} />
              </>
            )}
            {slide.id === 'close' && (
              <>
                <p className={styles.team}>
                  {deck.team.join(' · ')}
                  <span>Supervised by {deck.supervisor} · University of Zambia</span>
                </p>
                <Partners className={styles.partners} />
              </>
            )}
          </section>
          <section className={styles.visual} aria-label="Slide visual">
            <Visual visual={slide.visual} step={step} stepped={steps > 0} />
          </section>
        </main>

        {notes && slide.notes && (
          <aside className={styles.notes} aria-label="Speaker notes">
            <span className="label">Speaker notes · {part.presenter}</span>
            <p>{slide.notes}</p>
          </aside>
        )}

        <footer className={styles.progress}>
          <div className={styles.track} aria-hidden="true">
            {slides.map((item, i) => (
              <button
                key={item.slide.id}
                type="button"
                tabIndex={-1}
                data-done={i <= index}
                style={{ '--p': `var(--c-${item.part.colour})` } as React.CSSProperties}
                onClick={() => go(i)}
              />
            ))}
          </div>
          {steps > 0 && (
            <span className={styles.steps} aria-label={`Step ${step} of ${steps}`}>
              {Array.from({ length: steps }, (_, i) => (
                <i key={i} data-on={i < step} />
              ))}
            </span>
          )}
          <em>← → move · F full screen · N notes · 1 2 3 parts · top edge for menu</em>
        </footer>
      </div>
    </>
  );
}
