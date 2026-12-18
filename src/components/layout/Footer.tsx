import { Fragment } from 'react';
import BrandMark from '@/components/ui/BrandMark';
import Partners from '@/components/ui/Partners';
import ArrowIcon from '@/components/ui/ArrowIcon';
import SmartLink from '@/components/ui/SmartLink';
import type { FooterContent, InvitationContent, NavLink, Word } from '@/types/content';
import BackToTop from './BackToTop';
import styles from './Footer.module.css';

interface FooterProps {
  invitation: InvitationContent;
  content: FooterContent;
}

/** A link whose label rolls up to a darker copy on hover. Phones show the text alone. */
function RollLink({ link }: { link: NavLink }) {
  return (
    <SmartLink href={link.href} className={styles.rollLink}>
      <span className={styles.roll}>
        <span className={styles.rollBase}>{link.label}</span>
        <span className={styles.rollHover} aria-hidden="true">
          {link.label}
        </span>
      </span>
      <ArrowIcon direction={link.external ? 'up-right' : 'right'} size={10} className={styles.rollIcon} />
    </SmartLink>
  );
}

/** The words of one line; marked words are set bold in the domain colours. */
function Words({ words }: { words: Word[] }) {
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className={word.strong ? styles.accent : undefined}>{word.text}</span>
    </Fragment>
  ));
}

/**
 * One line of the closing slogan: an outline, and a solid copy that fills in from the left
 * as the line scrolls into view (pure CSS). Phones get a simple rise instead.
 */
function RevealLine({ words, index }: { words: Word[]; index: number }) {
  return (
    <span className={styles.reveal} data-line={index} aria-hidden="true">
      <span className={styles.revealGhost}>
        <Words words={words} />
      </span>
      <span className={styles.revealFill}>
        <Words words={words} />
      </span>
    </span>
  );
}

export default function Footer({ invitation, content }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <section id="access" className={styles.invitation} aria-labelledby="invitation-title">
        <div className={styles.composition}>
          <h2 id="invitation-title" className={styles.invitationTitle}>
            <span className="sr-only">{invitation.title.map((words) => words.map((w) => w.text).join(' ')).join(' ')}</span>
            {invitation.title.map((words, i) => (
              <RevealLine key={i} words={words} index={i} />
            ))}
          </h2>
          <div className={styles.action}>
            <p className={styles.description}>{invitation.description}</p>
            <SmartLink href={invitation.action.href} className={styles.bigButton}>
              <span className={styles.bigBase}>{invitation.action.label}</span>
              <span className={styles.bigOverlay} aria-hidden="true">
                <span className={styles.bigBase}>{invitation.action.label}</span>
              </span>
              <span className={styles.arrowWindow} aria-hidden="true">
                <ArrowIcon direction="up-right" size={18} className={styles.arrowOut} />
                <ArrowIcon direction="up-right" size={18} className={styles.arrowIn} />
              </span>
            </SmartLink>
          </div>
        </div>
      </section>

      <div className={`container ${styles.lower}`}>
        <div className={styles.grid}>
          {content.columns.map((column, i) => (
            <nav key={i} className={styles.column} aria-label={column.name}>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <RollLink link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={`${styles.column} ${styles.brandColumn}`}>
            <BrandMark />
            <p className={styles.tagline}>
              {content.taglineThin} <strong>{content.taglineBold}</strong>
            </p>
            <p className={styles.about}>{content.about}</p>
            <Partners className={styles.partners} />
          </div>
        </div>

        <div className={styles.record}>
          <p className={styles.copyright}>
            {/* Each name stays whole; the line may break only between names. */}
            {content.copyright.split(' · ').map((part, i) => (
              <Fragment key={part}>
                {i > 0 && ' · '}
                <span>{part}</span>
              </Fragment>
            ))}
          </p>
          <BackToTop className={styles.top} />
        </div>
      </div>
    </footer>
  );
}
