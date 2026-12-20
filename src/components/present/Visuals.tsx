'use client';

import { useEffect, useRef, useState } from 'react';
import { domainIcon } from '@/components/charts/chartIcon';
import Dashboard from '@/components/charts/Dashboard';
import BrandIcon from '@/components/ui/BrandIcon';
import BrandMark from '@/components/ui/BrandMark';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import { architecture } from '@/content/architecture';
import { domains } from '@/content/domains';
import { systems } from '@/content/home';
import type { DiagramSpec, SlideVisual, StatItem } from '@/types/presentation';
import styles from './Visuals.module.css';
import ScatterDiagram from './ScatterDiagram';
import UmlDiagram from './UmlDiagram';

const colour = (name?: string) => ({ '--c': name ? `var(--c-${name})` : 'var(--ink)' }) as React.CSSProperties;
const delay = (i: number, step = 0.08, start = 0.15) => ({ animationDelay: `${start + i * step}s` });

/** Counts a figure up from zero when it appears: "8,792" runs 0 → 8,792; words stay as they are. */
function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  const target = match ? Number(match[2].replaceAll(',', '')) : 0;
  const [shown, setShown] = useState(match ? 0 : target);
  const frame = useRef(0);

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [value]);

  if (!match) return <>{value}</>;
  return <>{`${match[1]}${shown.toLocaleString('en-GB')}${match[3]}`}</>;
}

function Stats({ items, note }: { items: StatItem[]; note?: string }) {
  return (
    <div className={styles.statsWrap}>
      <div className={styles.stats}>
        {items.map((item, i) => (
          <div key={item.label} className={styles.stat} style={{ ...colour(item.colour), ...delay(i) }}>
            <strong>
              <CountUp value={item.value} />
            </strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  );
}

function Title() {
  return (
    <div className={styles.title}>
      <ul className={styles.chips}>
        {domains.map((domain, i) => (
          <li key={domain.slug} style={{ ...colour(domain.colour), ...delay(i, 0.1, 0.4) }}>
            <DataIcon name={domainIcon(domain)} size={18} />
            {domain.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One question drops in on each press of Next; the answer comes last. */
function Questions({ items, answer, step }: { items: string[]; answer: string; step: number }) {
  return (
    <div className={styles.questions}>
      <ol>
        {items.slice(0, step).map((item, i) => (
          <li key={item} style={colour(domains[i]?.colour)}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {item}
          </li>
        ))}
      </ol>
      {step > items.length && <p>{answer}</p>}
    </div>
  );
}

function Dots({ total, filled, caption }: { total: number; filled: number; caption: string }) {
  return (
    <div className={styles.dotsWrap}>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} data-on={i < filled} style={delay(i, 0.045, 0.2)} />
        ))}
      </div>
      <div className={styles.dotsFigure}>
        <strong>
          <CountUp value={String(filled)} />
          <em> of {total}</em>
        </strong>
        <span>{caption}</span>
      </div>
    </div>
  );
}

function Domains() {
  return (
    <ul className={styles.domains}>
      {domains.map((domain, i) => (
        <li key={domain.slug} style={{ ...colour(domain.colour), ...delay(i) }}>
          <header>
            <DataIcon name={domainIcon(domain)} size={22} />
            <span className="status" data-status={domain.status}>
              {domain.status}
            </span>
          </header>
          <strong>{domain.name}</strong>
          <p>{domain.summary}</p>
        </li>
      ))}
    </ul>
  );
}

function Demo() {
  const [active, setActive] = useState(0);
  const domain = domains[active];
  return (
    <div className={styles.demo}>
      <nav className={styles.demoTabs} aria-label="Dashboards">
        {domains.map((item, i) => (
          <button key={item.slug} type="button" aria-current={i === active} style={colour(item.colour)} onClick={() => setActive(i)}>
            <DataIcon name={domainIcon(item)} size={14} />
            {item.name.replace(' & Employment', '')}
          </button>
        ))}
      </nav>
      <div className={styles.demoFrame} key={domain.slug}>
        <Dashboard spec={domain.dashboard} variant="page" />
      </div>
    </div>
  );
}

function Systems() {
  return (
    <div className={styles.systems}>
      {systems.groups.map((group, i) => (
        <section key={group.domain} style={{ ...colour(group.colour), ...delay(i, 0.12) }}>
          <header>
            <strong>{group.domain}</strong>
            <span className="status" data-status={group.status}>
              {group.status}
            </span>
          </header>
          <ul>
            {group.systems.map((system) => (
              <li key={system.name}>
                <span>{system.name}</span>
                <em>{system.access.join(' · ')}</em>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Transforms({ rows }: { rows: Extract<SlideVisual, { type: 'transforms' }>['rows'] }) {
  return (
    <ol className={styles.transforms}>
      {rows.map((row, i) => (
        <li key={row.name} style={{ ...colour(row.colour), ...delay(i, 0.12) }}>
          <span className={styles.transformName}>{row.name}</span>
          <code className={styles.before}>{row.before}</code>
          <span className={styles.arrow} aria-hidden="true" />
          <code className={styles.after}>{row.after}</code>
        </li>
      ))}
    </ol>
  );
}

function Cards({ items, columns = 2, footer }: Extract<SlideVisual, { type: 'cards' }>) {
  return (
    <div className={styles.cardsWrap}>
      <ul className={styles.cards} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {items.map((item, i) => (
          <li key={item.title} style={{ ...colour(item.colour), ...delay(i, 0.1) }}>
            {item.tag && <span className={styles.cardTag}>{item.tag}</span>}
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
      {footer && (
        <div className={styles.path} style={delay(items.length, 0.1)}>
          <span className="label">{footer.label}</span>
          <ol>
            {footer.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/** A university's systems: a headline count, then one group of systems per step, then a closing line. */
function Estate({ count, countLabel, groups, footer, step }: Extract<SlideVisual, { type: 'estate' }> & { step: number }) {
  if (step === 0) {
    return (
      <div className={styles.statsWrap}>
        <div className={styles.stats}>
          <div className={styles.stat} style={colour('ink')}>
            <strong>
              <CountUp value={count} />
            </strong>
            <span>{countLabel}</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.estateWrap}>
      <div className={styles.estate}>
        {groups.slice(0, step).map((group) => (
          <section key={group.label} style={colour(group.colour)}>
            <header>
              <strong>{group.label}</strong>
              <span>{group.systems.length}</span>
            </header>
            <ul>
              {group.systems.map((system, i) => (
                <li key={system.host} style={delay(i, 0.06, 0.1)}>
                  <span>{system.name}</span>
                  <em>{system.host}</em>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {footer && step > groups.length && <p className={styles.estateFooter}>{footer}</p>}
    </div>
  );
}

const RING_COLOURS = ['research', 'students', 'staff', 'reporting'];

function Layers() {
  const rings = architecture.security.rings;
  return (
    <ol className={styles.layers}>
      {rings.map((ring, i) => (
        <li key={ring.name} style={{ ...colour(RING_COLOURS[i]), ...delay(rings.length - 1 - i, 0.18) }}>
          <span className={styles.layerIndex}>{String(i + 1).padStart(2, '0')}</span>
          <strong>{ring.name}</strong>
          <ul>
            {ring.controls.map((control) => (
              <li key={control}>{control}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/** The delivery flow from the site's architecture content, drawn as a UML activity strip. */
function deliveryDiagram(): DiagramSpec {
  const steps = architecture.delivery.steps;
  const w = 176;
  const gap = (1000 - steps.length * w) / (steps.length - 1);
  const kinds = ['neutral', 'research', 'learning', 'students', 'ink'] as const;
  return {
    type: 'diagram',
    width: 1000,
    height: 150,
    nodes: steps.map((step, i) => ({
      id: step.name,
      x: i * (w + gap),
      y: 20,
      w,
      h: 110,
      title: step.name,
      sub: step.checks ? `${step.checks.length} checks` : undefined,
      stereotype: `step ${i + 1}`,
      kind: kinds[i % kinds.length],
    })),
    edges: steps.slice(1).map((step, i) => ({ from: steps[i].name, to: step.name, kind: 'ink' as const })),
  };
}

function Delivery({ stats }: { stats: StatItem[] }) {
  return (
    <div className={styles.delivery}>
      <div className={styles.deliveryDiagram}>
        <UmlDiagram spec={deliveryDiagram()} />
      </div>
      <Stats items={stats} />
    </div>
  );
}

function Stack() {
  return (
    <ul className={styles.stack}>
      {architecture.stack.layers.map((layer, i) => (
        <li key={layer.name} style={{ ...colour(layer.colour), ...delay(i, 0.1) }}>
          <header>
            <DataIcon name={layer.icon as DataIconName} size={18} />
            <strong>{layer.name}</strong>
            <em>{layer.purpose}</em>
          </header>
          <ul>
            {layer.tools.map((tool) => (
              <li key={tool.name}>
                {tool.icon && <BrandIcon slug={tool.icon} size={15} />}
                {tool.name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ items }: Extract<SlideVisual, { type: 'timeline' }>) {
  return (
    <ol className={styles.timeline}>
      {items.map((item, i) => (
        <li key={item.stage} style={{ ...colour(item.colour), ...delay(i, 0.2) }}>
          <span className={styles.timelineDot} />
          <strong>{item.stage}</strong>
          <p>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Close() {
  return (
    <div className={styles.close}>
      <BrandMark />
      <span className="label">Questions welcome</span>
    </div>
  );
}

/** Step 0 shows the figures; each step then pops up one attack and opens its defence. */
function Threats({ stats, note, attacks, step }: Extract<SlideVisual, { type: 'threats' }> & { step: number }) {
  if (step === 0) return <Stats items={stats} note={note} />;
  return (
    <ol className={styles.attacks}>
      {attacks.slice(0, step).map((attack, i) => (
        <li key={attack.name} style={colour(attack.colour)} data-current={i === step - 1}>
          <div className={styles.attack}>
            <span>{`Attack ${String(i + 1).padStart(2, '0')}`}</span>
            <strong>{attack.name}</strong>
            <p>{attack.what}</p>
          </div>
          <i className={styles.attackArrow} aria-hidden="true" />
          <div className={styles.defence}>
            <span>What IDA does</span>
            <ul>
              {attack.fixes.map((fix) => (
                <li key={fix}>{fix}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Logos({ groups, more, note, step, stepped }: Extract<SlideVisual, { type: 'logos' }> & { step: number; stepped: boolean }) {
  const shown = stepped ? groups.slice(0, step) : groups;
  return (
    <div className={styles.logosWrap}>
      {shown.map((group, g) => (
        <section key={group.label ?? g} className={styles.logoGroup} style={colour(group.colour)}>
          {group.label && <span className={styles.logoLabel}>{group.label}</span>}
          <ul className={styles.logos}>
            {group.items.map((item, i) => (
              <li key={item.name} title={item.name} style={delay(i, 0.07, 0.1)}>
                <span className={styles.logoBox}>
                  {item.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, small local files
                    <img src={item.logo} alt={item.name} />
                  ) : (
                    <b aria-label={item.name}>{item.short}</b>
                  )}
                </span>
                <small>{item.short}</small>
              </li>
            ))}
            {more && g === groups.length - 1 && (
              <li className={styles.logoMore} style={delay(group.items.length, 0.07, 0.1)}>
                <span className={styles.logoBox}>
                  <b>+</b>
                </span>
                <small>{more}</small>
              </li>
            )}
          </ul>
        </section>
      ))}
      {note && (!stepped || step >= groups.length) && <p className={styles.logoNote}>{note}</p>}
    </div>
  );
}

/** Draws a slide's visual from its description. */
export default function Visual({ visual, step = 0, stepped = false }: { visual: SlideVisual; step?: number; stepped?: boolean }) {
  switch (visual.type) {
    case 'diagram':
      return <UmlDiagram spec={visual} />;
    case 'title':
      return <Title />;
    case 'questions':
      return <Questions items={visual.items} answer={visual.answer} step={step} />;
    case 'scatter':
      return <ScatterDiagram spec={visual} step={step} />;
    case 'dots':
      return <Dots total={visual.total} filled={visual.filled} caption={visual.caption} />;
    case 'domains':
      return <Domains />;
    case 'demo':
      return <Demo />;
    case 'systems':
      return <Systems />;
    case 'estate':
      return <Estate {...visual} step={stepped ? step : visual.groups.length + 1} />;
    case 'transforms':
      return <Transforms rows={visual.rows} />;
    case 'logos':
      return <Logos {...visual} step={step} stepped={stepped} />;
    case 'threats':
      return <Threats {...visual} step={step} />;
    case 'stats':
      return <Stats items={visual.items} note={visual.note} />;
    case 'cards':
      return <Cards {...visual} />;
    case 'layers':
      return <Layers />;
    case 'delivery':
      return <Delivery stats={visual.stats} />;
    case 'stack':
      return <Stack />;
    case 'timeline':
      return <Timeline {...visual} />;
    case 'close':
      return <Close />;
  }
}
