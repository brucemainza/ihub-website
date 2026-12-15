import type { DataIconName } from '@/components/ui/DataIcon';
import type { ChartSpec, Domain } from '@/types/content';

/** The icon that names each chart kind. Kept apart from the charts so client code can use it cheaply. */
export const chartIcon: Record<ChartSpec['kind'], DataIconName> = {
  area: 'area',
  columns: 'columns',
  bars: 'bars',
  donut: 'donut',
  heat: 'heatmap',
  steps: 'steps',
};

/** The icon that stands for a domain: its own, or its card chart's. */
export function domainIcon(domain: Pick<Domain, 'icon' | 'card'>): DataIconName {
  return (domain.icon as DataIconName | undefined) ?? chartIcon[domain.card.kind];
}
