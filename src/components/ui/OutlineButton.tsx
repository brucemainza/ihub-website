import type { NavLink } from '@/types/content';
import ArrowIcon from './ArrowIcon';
import SmartLink from './SmartLink';
import styles from './OutlineButton.module.css';

/** Bordered mono button; white fills it from the left on hover. */
export default function OutlineButton({ link }: { link: NavLink }) {
  return (
    <SmartLink href={link.href} className={styles.button}>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{link.label}</span>
      <ArrowIcon direction={link.href.startsWith('#') ? 'down' : 'up-right'} size={12} className={styles.icon} />
    </SmartLink>
  );
}
