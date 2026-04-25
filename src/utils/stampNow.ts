export function stampNow(): string {
  const now = new Date();
  const hh = now.getHours().toString().padStart(2, '0');
  const mm = now.getMinutes().toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

export function orkId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
