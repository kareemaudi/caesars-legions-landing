export function abBucket(key: string, seed = 0): 'A' | 'B' {
  const h = Math.abs(hashCode(`${key}:${seed}`))
  return h % 2 === 0 ? 'A' : 'B'
}

function hashCode(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = (hash << 5) - hash + str.charCodeAt(i)
  return hash | 0
}
