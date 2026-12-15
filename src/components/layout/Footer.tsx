import BrandMark from '@/components/ui/BrandMark';
import ArrowIcon from '@/components/ui/ArrowIcon';
import SmartLink from '@/components/ui/SmartLink';
import type { FooterContent, InvitationContent, NavLink } from '@/types/content';
import BackToTop from './BackToTop';
import styles from './Footer.module.css';

interface FooterProps {
  invitation: InvitationContent;
  content: FooterContent;
}

/** A link whose label rolls up to a brighter copy on hover. */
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

export default function Footer({ invitation, content }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <section id="access" className={styles.invitation} aria-labelledby="invitation-title">
        <div className={styles.composition}>
          <h2 id="invitation-title" className={styles.invitationTitle}>
            <span>{invitation.titleThin}</span>
            <span>{invitation.titleBold}</span>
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

      <div className={styles.lower}>
        <div className={`container ${styles.grid}`}>
          {content.columns.map((column) => (
            <div key={column.label} className={styles.column}>
              <span className="label">{column.label}</span>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <RollLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={`${styles.column} ${styles.brandColumn}`}>
            <span className="label">{content.brandLabel}</span>
            <BrandMark />
            <p className={styles.tagline}>
              {content.taglineThin} <strong>{content.taglineBold}</strong>
            </p>
            <p className={styles.about}>{content.about}</p>
          </div>

          <div className={`${styles.column} ${styles.recordColumn}`}>
            <span className="label">{content.recordLabel}</span>
            <ul className={styles.record}>
              <li>{content.copyright}</li>
              <li>
                <BackToTop className={styles.top} />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
