import DataIcon from '@/components/ui/DataIcon';
import type { Faq as FaqItem } from '@/types/content';
import styles from './Faq.module.css';

interface FaqProps {
  id?: string;
  titleThin: string;
  titleBold: string;
  items: FaqItem[];
}

/**
 * Questions as native disclosure elements: no JavaScript, keyboard-ready, and every answer
 * is in the HTML for search engines. The same items feed the page's FAQPage data.
 */
export default function Faq({ id = 'faq', titleThin, titleBold, items }: FaqProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <h2 id={`${id}-title`} className={styles.title}>
            {titleThin}
            <br />
            <strong>{titleBold}</strong>
          </h2>
        </div>
        <div className={styles.list}>
          {items.map((item, i) => (
            <details key={item.question} className={styles.item} name={`${id}-group`} open={i === 0}>
              <summary className={styles.question}>
                <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.question}</h3>
                <DataIcon name="plus" size={18} className={styles.icon} />
              </summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
