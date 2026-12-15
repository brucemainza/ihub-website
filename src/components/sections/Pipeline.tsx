import { stageDiagrams } from '@/components/pipeline/StageDiagrams';
import SectionLabel from '@/components/ui/SectionLabel';
import type { PipelineContent } from '@/types/content';
import PipelineExplorer from './PipelineExplorer';
import styles from './Pipeline.module.css';

/**
 * "01 / System Architecture": the stages beside the platform diagram. The detailed stage
 * diagrams are drawn here, on the server, and handed to the explorer, so they add no
 * JavaScript; the explorer only decides which one is showing.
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
      <div className="container">
        <PipelineExplorer steps={content.steps} diagram={content.diagram} details={stageDiagrams(content.stages)} />
      </div>
    </section>
  );
}
