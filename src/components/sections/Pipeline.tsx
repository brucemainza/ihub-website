import { stageDiagrams } from '@/components/pipeline/StageDiagrams';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import SectionLabel from '@/components/ui/SectionLabel';
import type { PipelineContent } from '@/types/content';
import PipelineExplorer from './PipelineExplorer';
import styles from './Pipeline.module.css';

/**
 * "How data flows": the stages beside the platform diagram. The detailed stage
 * diagrams are drawn here, on the server, and handed to the explorer, so they add no
 * JavaScript; the explorer only decides which one is showing. Phones get a plain, fully
 * written-out list of the stages instead, which reads well on a small screen.
 */
export default function Pipeline({ content }: { content: PipelineContent }) {
  return (
    <section id="pipeline" className={styles.section} aria-labelledby="pipeline-title">
      <div className={`container ${styles.heading}`}>
        <SectionLabel rule={false}>{content.label}</SectionLabel>
        <h2 id="pipeline-title" className={styles.title}>
          {content.title}
        </h2>
      </div>
      <div className={`container ${styles.explorerWrap}`}>
        <PipelineExplorer steps={content.steps} diagram={content.diagram} details={stageDiagrams(content.stages)} />
      </div>
      <ol className={`container ${styles.mobileStages}`}>
        {content.steps.map((step, i) => (
          <li key={step.title} className={styles.mobileStage}>
            <span className={styles.mobileIndex}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={styles.mobileTitle}>{step.title}</h3>
            <p className={styles.mobileDetail}>{step.detail}</p>
            <ul className={styles.stepPoints}>
              {step.points.map((point) => (
                <li key={point.text}>
                  <DataIcon name={point.icon as DataIconName} size={14} />
                  {point.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
