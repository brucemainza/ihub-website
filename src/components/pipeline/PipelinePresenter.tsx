'use client';

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ArrowIcon from '@/components/ui/ArrowIcon';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import type { PipelineContent } from '@/types/content';
import styles from './PipelinePresenter.module.css';

interface PresenterProps {
  steps: PipelineContent['steps'];
  diagram: PipelineContent['diagram'];
  details: ReactNode[];
  start: number;
  onClose: () => void;
}

/** The width a diagram is laid out at before it is scaled to fill the screen. */
const STAGE_WIDTH = 900;

/**
 * Lays its child out at a fixed width, then scales it (CSS zoom) to the largest size that
 * fits the space, so a diagram fills a projector screen whatever its resolution.
 */
function FitBox({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const box = outer.current;
    const content = inner.current;
    if (!box || !content) return;
    const fit = () => {
      content.style.zoom = '1';
      const height = content.offsetHeight || 1;
      const scale = Math.min(box.clientWidth / STAGE_WIDTH, box.clientHeight / height, 2);
      content.style.zoom = String(Math.max(0.5, scale));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [children]);

  return (
    <div ref={outer} className={styles.fit}>
      <div ref={inner} className={styles.fitInner} style={{ width: STAGE_WIDTH }}>
        {children}
      </div>
    </div>
  );
}

/** Slide 0: the whole platform, every box with its full description. */
function Overview({ diagram }: { diagram: PipelineContent['diagram'] }) {
  return (
    <div className={styles.overview}>
      <span className={styles.planeLabel}>
        <i data-plane="control" />
        {diagram.controlLabel}
      </span>
      <div className={styles.controlRow}>
        {diagram.control.map((node) => (
          <div key={node.id} className={styles.node} data-plane="control">
            <strong>{node.title}</strong>
            <em>{node.detail}</em>
            <p>{node.description}</p>
          </div>
        ))}
      </div>
      <span className={styles.planeLabel}>
        <i data-plane="data" />
        {diagram.dataLabel}
      </span>
      <div className={styles.dataRow}>
        {diagram.data.map((node, i) => (
          <div key={node.id} className={styles.dataCell}>
            {i > 0 && <span className={styles.flow} aria-hidden="true" />}
            <div className={styles.node} data-plane="data">
              <strong>{node.title}</strong>
              <em>{node.detail}</em>
              <p>{node.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Full-screen presentation of the pipeline for a projector: one slide for the whole
 * platform, then one per stage, each with large type on the left and its diagram scaled to
 * fill the right. Arrow keys, Page Up/Down (clickers), Space, number keys or the tabs move
 * between slides; Escape leaves.
 */
export default function PipelinePresenter({ steps, diagram, details, start, onClose }: PresenterProps) {
  const [slide, setSlide] = useState(start);
  const root = useRef<HTMLDivElement>(null);
  const last = steps.length;
  const go = useCallback((next: number) => setSlide(Math.max(0, Math.min(last, next))), [last]);

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    onClose();
  }, [onClose]);

  useEffect(() => {
    const element = root.current;
    element?.focus();
    element?.requestFullscreen?.().catch(() => {});
    document.body.style.overflow = 'hidden';
    const onFullscreen = () => {
      if (!document.fullscreenElement) onClose();
    };
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, [onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(event.key)) go(slide + 1);
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(event.key)) go(slide - 1);
      else if (event.key === 'Home') go(0);
      else if (event.key === 'End') go(last);
      else if (/^[0-9]$/.test(event.key)) go(Number(event.key));
      else if (event.key === 'Escape') close();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slide, go, close, last]);

  const stage = slide > 0 ? steps[slide - 1] : null;
  const tabs = ['Whole platform', ...steps.map((step) => step.title)];

  return (
    <div ref={root} className={styles.presenter} role="dialog" aria-modal="true" aria-label="Pipeline presentation" tabIndex={-1}>
      <header className={styles.bar}>
        <span className={styles.brand}>
          <DataIcon name="pipeline" size={18} />
          IDA · The Pipeline
        </span>
        <nav className={styles.tabs} aria-label="Slides">
          {tabs.map((tab, i) => (
            <button key={tab} type="button" className={styles.tab} aria-current={slide === i} onClick={() => go(i)}>
              {i > 0 && <span>{String(i).padStart(2, '0')}</span>}
              {tab}
            </button>
          ))}
        </nav>
        <span className={styles.controls}>
          <button type="button" className={styles.icon} onClick={() => go(slide - 1)} disabled={slide === 0} aria-label="Previous">
            <ArrowIcon direction="left" size={18} />
          </button>
          <button type="button" className={styles.icon} onClick={() => go(slide + 1)} disabled={slide === last} aria-label="Next">
            <ArrowIcon direction="right" size={18} />
          </button>
          <button type="button" className={styles.exit} onClick={close}>
            Exit
          </button>
        </span>
      </header>

      <main className={styles.body} key={slide}>
        <section className={styles.text}>
          {stage ? (
            <>
              <span className={styles.kicker}>{`Stage ${String(slide).padStart(2, '0')} of ${String(last).padStart(2, '0')}`}</span>
              <h2 className={styles.title}>{stage.title}.</h2>
              <p className={styles.detail}>{stage.detail}</p>
              <ul className={styles.points}>
                {stage.points.map((point) => (
                  <li key={point.text}>
                    <DataIcon name={point.icon as DataIconName} size={22} />
                    {point.text}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <span className={styles.kicker}>How IDA works</span>
              <h2 className={styles.title}>The Pipeline.</h2>
              <ol className={styles.agenda}>
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <button type="button" onClick={() => go(i + 1)}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <strong>{step.title}</strong>
                      <em>{step.description}</em>
                    </button>
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>
        <section className={styles.visual} aria-label={stage ? `${stage.title} diagram` : 'Platform diagram'}>
          <FitBox>{stage ? details[slide - 1] : <Overview diagram={diagram} />}</FitBox>
        </section>
      </main>

      <footer className={styles.progress} aria-hidden="true">
        {tabs.map((tab, i) => (
          <span key={tab} data-done={i <= slide} />
        ))}
        <em>← → to move · Esc to leave</em>
      </footer>
    </div>
  );
}
