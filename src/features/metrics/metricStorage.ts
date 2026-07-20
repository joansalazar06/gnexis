import { loadCollection, removeItem, upsertItem } from '../../shared/lib/storage'
import type { BodyMetric } from './types'

const STORE_NAME = 'metrics'

export function listMetrics(): BodyMetric[] {
  return loadCollection<BodyMetric>(STORE_NAME).sort((a, b) => b.date.localeCompare(a.date))
}

export function saveMetric(metric: BodyMetric): void {
  upsertItem(STORE_NAME, metric)
}

export function deleteMetric(id: string): void {
  removeItem(STORE_NAME, id)
}
