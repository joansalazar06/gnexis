const PREFIX = 'gnexis'

function key(name: string) {
  return `${PREFIX}:${name}`
}

export function load<T>(name: string, fallback: T): T {
  const raw = localStorage.getItem(key(name))
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function save<T>(name: string, value: T): void {
  localStorage.setItem(key(name), JSON.stringify(value))
}

const STORE_NAMES = ['exercises', 'routines', 'sessions', 'metrics'] as const

export function exportBackup(): string {
  const backup: Record<string, unknown> = {}
  for (const name of STORE_NAMES) {
    const raw = localStorage.getItem(key(name))
    if (raw) backup[name] = JSON.parse(raw)
  }
  return JSON.stringify(backup, null, 2)
}

export function importBackup(json: string): void {
  const backup = JSON.parse(json) as Record<string, unknown>
  for (const name of STORE_NAMES) {
    if (name in backup) save(name, backup[name])
  }
}

export function loadCollection<T extends { id: string }>(name: string): T[] {
  return load<T[]>(name, [])
}

export function upsertItem<T extends { id: string }>(name: string, item: T): void {
  const items = loadCollection<T>(name)
  const idx = items.findIndex((i) => i.id === item.id)
  if (idx >= 0) items[idx] = item
  else items.push(item)
  save(name, items)
}

export function removeItem(name: string, id: string): void {
  const items = loadCollection<{ id: string }>(name)
  save(
    name,
    items.filter((i) => i.id !== id),
  )
}
