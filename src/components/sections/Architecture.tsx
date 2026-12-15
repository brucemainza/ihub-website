import { colourVar } from '@/components/charts/Charts';
import BrandIcon from '@/components/ui/BrandIcon';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import type { ArchBox, ArchitectureContent, SecurityRing } from '@/types/content';
import styles from './Architecture.module.css';

const icon = (name: string) => name as DataIconName;

/** A labelled box in the system diagram. */
function Box({ box, tone = 'plain' }: { box: ArchBox; tone?: 'plain' | 'edge' | 'store' | 'job' }) {
  return (
    <div className={styles.box} data-tone={tone}>
      <DataIcon name={icon(box.icon)} size={16} className={styles.boxIcon} />
      <span>
        <strong>{box.name}</strong>
        <em>{box.detail}</em>
      </span>
    </div>
  );
}

/** An arrow with data moving along it. `dir` is the direction of travel on wide screens. */
function Link({ label, dir = 'right' }: { label?: string; dir?: 'right' | 'left' | 'down' }) {
  return (
    <div className={styles.link} data-dir={dir} aria-hidden="true">
      <span className={styles.linkLine} />
      {label && <span className={styles.linkLabel}>{label}</span>}
    </div>
  );
}

function SystemDiagram({ system }: { system: ArchitectureContent['system'] }) {
  return (
    <figure className={styles.system} aria-label={system.title}>
      <div className={styles.column}>
        <span className={styles.frameTitle}>Sources</span>
        {system.sources.map((source) => (
          <Box key={source.name} box={source} />
        ))}
      </div>

      <Link label="HTTPS" />

      <div className={styles.frame}>
        <span className={styles.frameTitle}>{system.pipeline.title}</span>
        {system.pipeline.boxes.map((box, i) => (
          <div key={box.name} className={styles.stack}>
            {i > 0 && <Link dir="down" />}
            <Box box={box} />
          </div>
        ))}
      </div>

      <Link label="Release" />

      <div className={styles.frame} data-kind="server">
        <span className={styles.frameTitle}>{system.server.title}</span>
        <div className={styles.serverGrid}>
          <div className={styles.serverMain}>
            <Box box={system.server.edge} tone="edge" />
            {system.server.apps.map((box) => (
              <div key={box.name} className={styles.stack}>
                <Link dir="down" />
                <Box box={box} />
              </div>
            ))}
            <Link dir="down" />
            <div className={styles.stores}>
              {system.server.stores.map((box) => (
                <Box key={box.name} box={box} tone="store" />
              ))}
            </div>
          </div>
          <div className={styles.jobs}>
            {system.server.jobs.map((box) => (
              <Box key={box.name} box={box} tone="job" />
            ))}
          </div>
        </div>
      </div>

      <Link label="Sign in" dir="left" />

      <div className={styles.column} data-kind="people">
        <span className={styles.frameTitle}>People</span>
        <Box box={system.people} />
      </div>
    </figure>
  );
}

/** Nested rings, outermost first: each ring holds its controls and the next ring inside. */
function Rings({ rings, depth = 0 }: { rings: SecurityRing[]; depth?: number }) {
  const [ring, ...inner] = rings;
  if (!ring) return null;
  return (
    <div className={styles.ring} data-depth={depth} data-core={inner.length === 0}>
      <div className={styles.ringHead}>
        <span className={styles.ringName}>
          <DataIcon name={inner.length === 0 ? 'database' : 'shield'} size={16} />
          {ring.name}
        </span>
        <ul className={styles.controls}>
          {ring.controls.map((control) => (
            <li key={control}>{control}</li>
          ))}
        </ul>
      </div>
      {inner.length > 0 && <Rings rings={inner} depth={depth + 1} />}
    </div>
  );
}

/** "Built to last. Secure by design.": the system, its stack, how it is built and how it is secured. */
export default function Architecture({ content }: { content: ArchitectureContent }) {
  return (
    <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
      <div className={`container ${styles.head}`}>
        <h2 id="architecture-title" className={styles.title}>
          {content.titleThin}
          <br />
          <strong>{content.titleBold}</strong>
        </h2>
        <p className={styles.intro}>{content.intro}</p>
      </div>

      <div className={`container ${styles.block}`}>
        <h3 className={styles.blockTitle}>
          <span>01</span>
          {content.system.title}
        </h3>
        <SystemDiagram system={content.system} />
      </div>

      <div className={`container ${styles.block}`}>
        <h3 className={styles.blockTitle}>
          <span>02</span>
          {content.stack.title}
        </h3>
        <ol className={styles.layers}>
          {content.stack.layers.map((layer) => (
            <li key={layer.name} className={styles.layer} style={colourVar(layer.colour)}>
              <span className={styles.layerName}>
                <DataIcon name={icon(layer.icon)} size={20} />
                <span>
                  <strong>{layer.name}</strong>
                  <em>{layer.purpose}</em>
                </span>
              </span>
              <ul className={styles.tools}>
                {layer.tools.map((tool) => (
                  <li key={tool.name}>
                    {tool.icon && <BrandIcon slug={tool.icon} size={18} />}
                    {tool.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className={`container ${styles.block}`}>
        <h3 className={styles.blockTitle}>
          <span>03</span>
          {content.delivery.title}
        </h3>
        <p className={styles.blockIntro}>{content.delivery.intro}</p>
        <div className={styles.lane}>
          <span className={styles.laneTitle}>
            <DataIcon name="flow" size={14} />
            Every change
          </span>
          <ol className={styles.steps}>
            {content.delivery.steps.map((step, i) => (
              <li key={step.name} className={styles.step}>
                <span className={styles.stepDot}>{i + 1}</span>
                <strong>{step.name}</strong>
                <em>{step.detail}</em>
                {step.checks && (
                  <ul className={styles.checks}>
                    {step.checks.map((check) => (
                      <li key={check}>
                        <DataIcon name="steps" size={11} />
                        {check}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.lane} data-kind="data">
          <span className={styles.laneTitle}>
            <DataIcon name="database" size={14} />
            Every week
          </span>
          <ol className={styles.steps}>
            {content.delivery.data.map((step, i) => (
              <li key={step.name} className={styles.step}>
                <span className={styles.stepDot}>{i + 1}</span>
                <strong>{step.name}</strong>
                <em>{step.detail}</em>
              </li>
            ))}
          </ol>
        </div>
        <dl className={styles.facts}>
          {content.delivery.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`container ${styles.block}`}>
        <h3 className={styles.blockTitle}>
          <span>04</span>
          {content.security.title}
        </h3>
        <p className={styles.blockIntro}>{content.security.intro}</p>
        <Rings rings={content.security.rings} />
      </div>
    </section>
  );
}
