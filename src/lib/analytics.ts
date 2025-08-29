export function logEvent(name: string, payload?: Record<string, unknown>) {
 
  console.log(`[analytics] ${name}`, payload ?? {})
}
