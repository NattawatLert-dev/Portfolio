export const pad2 = (n) => String(n).padStart(2, '0')

// รับ array หรือ string คั่นด้วย comma แล้วคืน array เสมอ
export const toList = (value) => {
  if (Array.isArray(value)) return value
  if (typeof value === 'string') return value.split(',').map((s) => s.trim()).filter(Boolean)
  return []
}
