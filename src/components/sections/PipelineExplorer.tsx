'use client';

import { Fragment, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PipelinePresenter from '@/components/pipeline/PipelinePresenter';
import ArrowIcon from '@/components/ui/ArrowIcon';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import type { PipelineContent, PipelineNode } from '@/types/content';
import styles from './Pipeline.module.css';

interface ExplorerProps {
  steps: PipelineContent['steps'];
  diagram: PipelineContent['diagram'];
  /** One detailed architecture diagram per step, rendered on the server. */
  details: ReactNode[];
}

interface NodeProps {
  node: PipelineNode;
  plane: 'control' | 'data';
  active: boolean;
  dim: boolean;
  onSelect: (node: PipelineNode) => void;
}

/** One box in the overview. Pointing at it opens the stage it belongs to. */
function Node({ node, plane, active, dim, onSelect }: NodeProps) {
  return (
    <button
      type="button"
      className={styles.node}
      data-plane={plane}
      data-active={active}
      data-dim={dim}
      aria-pressed={active}
      onPointerEnter={(event) => event.pointerType === 'mouse' && onSelect(node)}
      onFocus={() => onSelect(node)}
      onClick={() => onSelect(node)}
    >
      <span className={styles.nodeMarker} aria-hidden="true" />
      <span className={styles.nodeTitle}>{node.title}</span>
      <span className={styles.nodeDetail}>{node.detail}</span>
    </button>
  );
}

/**
 * The pipeline explorer. At rest it shows the four stages and the whole platform. Pointing
 * at a stage (in the list or in the diagram) opens it: everything that happens in it opens
 * on the left, the overview boxes shrink into a strip, and the stage's own architecture
 * diagram is drawn underneath. The stage list keeps its layout, so nothing moves under the
 * pointer. Leaving the explorer returns to the overview.
 */
export default function PipelineExplorer({ steps, diagram, details }: ExplorerProps) {
  const [stage, setStage] = useState<number | null>(null);
  const [nodeId, setNodeId] = useState<string | null>(null);
  const [presenting, setPresenting] = useState(false);
  const presentButton = useRef<HTMLButtonElement>(null);
  const stopPresenting = () => {
    setPresenting(false);
    presentButton.current?.focus();
  };

  const open = (index: number, id: string | null = null) => {
    setStage(index);
    setNodeId(id);
  };
  const reset = () => {
    setStage(null);
    setNodeId(null);
  };
  const selectNode = (node: PipelineNode) => open(node.step, node.id);
  const nodeActive = (node: PipelineNode) => (nodeId ? nodeId === node.id : stage === node.step);
  const nodeDim = (node: PipelineNode) => stage !== null && node.step !== stage;

  return (
    <>
      <div className={styles.toolbar}>
        <button ref={presentButton} type="button" className={styles.present} onClick={() => setPresenting(true)}>
          <DataIcon name="columns" size={16} />
          Present full screen
        </button>
        <span className={styles.toolbarHint}>For projectors: one stage per slide, in large type. Use ← → to move, Esc to leave.</span>
      </div>
      <div
        className={styles.layout}
        data-open={stage !== null}
        onPointerLeave={(event) => event.pointerType === 'mouse' && reset()}
      >
        <div className={styles.stepsWrap}>
          <span className={styles.stepsTrack} aria-hidden="true" />
          <span className={styles.stepsBar} aria-hidden="true" />
          <ol className={styles.steps}>
            {steps.map((step, i) => {
              const state = stage === null ? 'idle' : stage === i ? 'active' : 'dim';
              return (
                <li
                  key={step.title}
                  className={styles.step}
                  data-state={state}
                  onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && open(i)}
                  onClick={() => open(i)}
                >
                  <h3 className={styles.stepHeading}>
                    <button
                      type="button"
                      className={styles.stepHead}
                      aria-expanded={stage === i}
                      aria-controls="pipeline-stage"
                      onFocus={() => open(i)}
                    >
                      <span className={styles.stepIndex}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={styles.stepTitle}>{step.title}</span>
                      <ArrowIcon direction="right" size={10} className={styles.stepArrow} />
                    </button>
                  </h3>
                  <p className={styles.stepText}>{step.description}</p>
                </li>
              );
            })}
          </ol>

          {/* The open stage's full story, below the list so the stages never move under the pointer. */}
          <div className={styles.stagePanel} data-open={stage !== null}>
            {steps.map((step, i) => (
              <div key={step.title} className={styles.stagePanelInner} hidden={stage !== i}>
                <span className={styles.stagePanelLabel}>{`What happens in ${step.title.toLowerCase()}`}</span>
                <p className={styles.stepDetail}>{step.detail}</p>
                <ul className={styles.stepPoints}>
                  {step.points.map((point) => (
                    <li key={point.text}>
                      <DataIcon name={point.icon as DataIconName} size={13} />
                      {point.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <figure className={styles.diagram} data-mode={stage === null ? 'overview' : 'detail'}>
          <div className={styles.glow} aria-hidden="true" />

          <figcaption className={styles.diagramHead}>
            <span className={styles.diagramTitle}>
              {stage === null ? (
                <>
                  {diagram.title} <span>{diagram.titleMuted}</span>
                </>
              ) : (
                <>
                  <span>{`Stage ${String(stage + 1).padStart(2, '0')} ·`}</span> {steps[stage].title}
                </>
              )}
            </span>
            {stage === null ? (
              <span className={styles.legend}>
                <span>
                  <i data-plane="control" />
                  {diagram.controlLabel}
                </span>
                <span>
                  <i data-plane="data" />
                  {diagram.dataLabel}
                </span>
              </span>
            ) : (
              <button type="button" className={styles.back} onClick={reset}>
                <ArrowIcon direction="left" size={10} />
                Whole platform
              </button>
            )}
          </figcaption>

          <div className={styles.planes}>
            <div className={styles.controlRow}>
              {diagram.control.map((node) => (
                <Node key={node.id} node={node} plane="control" active={nodeActive(node)} dim={nodeDim(node)} onSelect={selectNode} />
              ))}
            </div>
            <div className={styles.bridge} aria-hidden="true" />
            <div className={styles.dataRow}>
              {diagram.data.map((node, i) => (
                <Fragment key={node.id}>
                  {i > 0 && <span className={styles.connector} aria-hidden="true" />}
                  <Node node={node} plane="data" active={nodeActive(node)} dim={nodeDim(node)} onSelect={selectNode} />
                </Fragment>
              ))}
            </div>
          </div>

          <div id="pipeline-stage" className={styles.detail} aria-live="polite">
            {details.map((detail, i) => (
              <div key={i} hidden={stage !== i}>
                {detail}
              </div>
            ))}
          </div>

          <div className={styles.readout}>
            <span className={styles.hint}>
              <span className={styles.hintPointer}>Point at a stage to see how it works</span>
              <span className={styles.hintTouch}>Tap a stage to see how it works</span>
            </span>
            <div className={styles.ticks} aria-hidden="true">
              {steps.map((step, i) => (
                <span key={step.title} data-active={stage === i} />
              ))}
            </div>
          </div>
        </figure>
      </div>
      {presenting &&
        createPortal(
          <PipelinePresenter steps={steps} diagram={diagram} details={details} start={stage === null ? 0 : stage + 1} onClose={stopPresenting} />,
          document.body,
        )}
    </>
  );
}
