import Dashboard from '@/components/charts/Dashboard';
import OutlineButton from '@/components/ui/OutlineButton';
import type { HeroContent } from '@/types/content';
import RotatingWord from './RotatingWord';
import styles from './Hero.module.css';

/**
 * Full-height opening section on a plain background. The real heading is a
 * static `h1` for search engines and screen readers; the animated title beside it is
 * decorative. On wide screens a tilted dashboard floats on the right.
 */
export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.visual} aria-hidden="true">
        <Dashboard spec={content.dashboard} variant="hero" />
      </div>

      <div className={`container ${styles.content}`}>
        <h1 id="hero-title" className="sr-only">
          {content.heading}
        </h1>
        <div className={styles.title} aria-hidden="true">
          <span className={styles.mask}>
            <span className={`${styles.line} ${styles.thin}`}>
              <RotatingWord words={content.rotating} />
            </span>
          </span>
          <span className={styles.mask}>
            <span className={`${styles.line} ${styles.bold}`}>{content.titleBold}</span>
          </span>
        </div>
        <div className={styles.footer}>
          <OutlineButton link={content.action} />
        </div>
        <div className={styles.compact}>
          <Dashboard spec={content.dashboard} variant="compact" />
        </div>
      </div>
    </section>
  );
}
