/**
 * The detailed architecture diagram of each pipeline stage, drawn in HTML and CSS on the
 * server. The explorer shows one at a time. Every diagram reads its content from
 * `content/pipeline.ts`; nothing here is hard-coded text.
 */
import type { ReactNode } from 'react';
import { colourVar } from '@/components/charts/Charts';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import type { PipelineStages } from '@/types/content';
import styles from './StageDiagrams.module.css';

const icon = (name: string) => name as DataIconName;

/** An animated link: a line with a packet travelling along it and an arrowhead. */
function Flow({ vertical = false, label }: { vertical?: boolean; label?: string }) {
  return (
    <div className={styles.flow} data-vertical={vertical} aria-hidden="true">
      <span className={styles.flowLine} />
      {label && <span className={styles.flowLabel}>{label}</span>}
    </div>
  );
}

function Column({ title, iconName, children }: { title: string; iconName: DataIconName; children: ReactNode }) {
  return (
    <div className={styles.column}>
      <span className={styles.columnTitle}>
        <DataIcon name={iconName} size={12} />
        {title}
      </span>
      {children}
    </div>
  );
}

export function IngestDiagram({ stage }: { stage: PipelineStages['ingest'] }) {
  return (
    <div className={styles.diagram}>
      <div className={styles.row3}>
        <Column title="Source systems" iconName="database">
          <ul className={styles.sources}>
            {stage.sources.map((source) => (
              <li key={source.name} className={styles.source} data-private={source.private} style={colourVar(source.colour)}>
                <i className={styles.dot} />
                <span className={styles.sourceName}>{source.name}</span>
                <span className={styles.sourceProtocol}>{source.protocol}</span>
              </li>
            ))}
          </ul>
        </Column>

        <Flow label="HTTP" />

        <Column title="Connectors" iconName="flow">
          <div className={styles.box} data-accent="control">
            <span className={styles.boxKicker}>Base class</span>
            <span className={styles.boxTitle}>{stage.connector.base}</span>
            <code className={styles.code}>{stage.connector.signature}</code>
            <ul className={styles.classes}>
              {stage.connector.classes.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <ul className={styles.features}>
            {stage.connector.features.map((feature) => (
              <li key={feature.text}>
                <DataIcon name={icon(feature.icon)} size={12} />
                {feature.text}
              </li>
            ))}
          </ul>
        </Column>

        <Flow label="fetch()" />

        <Column title="Raw layer" iconName="table">
          <div className={styles.box}>
            <span className={styles.boxKicker}>Each record</span>
            <span className={styles.boxTitle}>{stage.record.name}</span>
            <table className={styles.fields}>
              <tbody>
                {stage.record.fields.map((field) => (
                  <tr key={field.name}>
                    <th scope="row">{field.name}</th>
                    <td>{field.type}</td>
                    <td>{field.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Flow vertical />
          <div className={styles.store}>
            <DataIcon name="database" size={16} />
            <span>
              <strong>{stage.store.name}</strong>
              <em>{stage.store.detail}</em>
            </span>
          </div>
        </Column>
      </div>
      <p className={styles.note}>
        <DataIcon name="shield" size={12} />
        {stage.note}
      </p>
    </div>
  );
}

export function RefineDiagram({ stage }: { stage: PipelineStages['refine'] }) {
  return (
    <div className={styles.diagram}>
      <ol className={styles.operations}>
        {stage.operations.map((op, i) => (
          <li key={op.name}>
            <span className={styles.opIndex}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.opName}>{op.name}</span>
            <code className={styles.code}>{op.example}</code>
          </li>
        ))}
      </ol>

      <div className={styles.refineGrid}>
        <div className={styles.lanes}>
          {stage.lanes.map((lane) => (
            <div key={lane.source} className={styles.lane} style={colourVar(lane.colour)}>
              <span className={styles.laneRaw}>
                <i className={styles.dot} />
                raw_{lane.source}
              </span>
              <Flow />
              <ul className={styles.models}>
                {lane.models.map((model) => (
                  <li key={model}>
                    stg_{lane.source}__{model}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <span className={styles.wall}>
            <DataIcon name="shield" size={12} />
            {stage.rule}
          </span>
        </div>

        <Column title="Reference seeds" iconName="heatmap">
          <ul className={styles.seeds}>
            {stage.seeds.map((seed) => (
              <li key={seed.name}>
                <code className={styles.code}>{seed.name}</code>
                <span>{seed.purpose}</span>
              </li>
            ))}
          </ul>
        </Column>
      </div>
    </div>
  );
}

export function MatchDiagram({ stage }: { stage: PipelineStages['match'] }) {
  return (
    <div className={styles.diagram}>
      <div className={styles.row3}>
        <Column title="Same paper, three sources" iconName="table">
          <ul className={styles.records}>
            {stage.example.map((record) => (
              <li key={record.source} className={styles.record} style={colourVar(record.colour)}>
                <span className={styles.recordSource}>
                  <i className={styles.dot} />
                  {record.source}
                </span>
                <span className={styles.recordTitle}>{record.title}</span>
                <span className={styles.recordMeta}>
                  DOI {record.doi} · {record.author}
                </span>
              </li>
            ))}
          </ul>
        </Column>

        <Flow />

        <Column title="Matching rules, in order" iconName="steps">
          {stage.rules.map((rule) => (
            <div key={rule.entity} className={styles.ladder}>
              <span className={styles.ladderTitle}>{rule.entity}</span>
              <ol>
                {rule.steps.map((step, i) => (
                  <li key={step.key}>
                    <span className={styles.ladderIndex}>{i + 1}</span>
                    <span>
                      <strong>{step.key}</strong>
                      <em>{step.detail}</em>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </Column>

        <Flow />

        <Column title="One record" iconName="database">
          <div className={styles.box} data-accent="data">
            <code className={styles.code}>{stage.result.model}</code>
            <span className={styles.boxTitle}>{stage.result.title}</span>
            <ul className={styles.flags}>
              {stage.result.flags.map((flag) => (
                <li key={flag.name} data-on={flag.on}>
                  <i />
                  {flag.name}
                </li>
              ))}
            </ul>
            <span className={styles.department}>
              <DataIcon name="flow" size={12} />
              {stage.result.department}
            </span>
          </div>
        </Column>
      </div>
      <p className={styles.note}>
        <DataIcon name="filter" size={12} />
        {stage.rule}
      </p>
    </div>
  );
}

export function ServeDiagram({ stage }: { stage: PipelineStages['serve'] }) {
  const half = Math.ceil(stage.dimensions.length / 2);
  const left = stage.dimensions.slice(0, half);
  const right = stage.dimensions.slice(half);
  const Dim = ({ name, via }: { name: string; via?: string }) => (
    <li className={styles.dim}>
      <code>{name}</code>
      {via && <em>via {via}</em>}
    </li>
  );
  return (
    <div className={styles.diagram}>
      <div className={styles.serveGrid}>
        <Column title="Star schema" iconName="columns">
          <div className={styles.star}>
            <ul className={styles.dims} data-side="left">
              {left.map((dim) => (
                <Dim key={dim.name} {...dim} />
              ))}
            </ul>
            <div className={styles.fact}>
              <code className={styles.factName}>{stage.fact.name}</code>
              <ul>
                {stage.fact.measures.map((measure) => (
                  <li key={measure}>{measure}</li>
                ))}
              </ul>
            </div>
            <ul className={styles.dims} data-side="right">
              {right.map((dim) => (
                <Dim key={dim.name} {...dim} />
              ))}
            </ul>
          </div>
        </Column>

        <Flow />

        <Column title="Serving path" iconName="pipeline">
          <ol className={styles.path}>
            {stage.path.map((step, i) => (
              <li key={step.name}>
                {i > 0 && <Flow vertical />}
                <div className={styles.pathStep}>
                  <DataIcon name={icon(step.icon)} size={14} />
                  <span>
                    <strong>{step.name}</strong>
                    <em>{step.detail}</em>
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <Flow vertical label="role check" />
          <ul className={styles.roles}>
            {stage.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </Column>
      </div>
      <div className={styles.governance}>
        {stage.governance.map((item) => (
          <div key={item.title} style={colourVar(item.colour)}>
            <DataIcon name="shield" size={14} />
            <span>
              <strong>{item.title}</strong>
              <em>{item.detail}</em>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** All four, in stage order, for the explorer. */
export function stageDiagrams(stages: PipelineStages): ReactNode[] {
  return [
    <IngestDiagram key="ingest" stage={stages.ingest} />,
    <RefineDiagram key="refine" stage={stages.refine} />,
    <MatchDiagram key="match" stage={stages.match} />,
    <ServeDiagram key="serve" stage={stages.serve} />,
  ];
}
