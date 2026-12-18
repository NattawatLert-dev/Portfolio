import { FALLBACK_PROJECTS, FALLBACK_SKILLS } from './fallbackData'

// ค่า default '/api' วิ่งผ่าน Vite proxy (dev) และ nginx (prod) — ไม่ hardcode localhost
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

async function request(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, options)
  if (!response.ok) throw new Error(`${options?.method ?? 'GET'} ${path} failed (${response.status})`)
  return response.status === 204 ? null : response.json()
}

// สร้างฟังก์ชันดึง list: ถ้า API ล่ม/ตอบผิดรูปแบบ → ใช้ fallback (แต่ไม่กลืนการ abort)
const getList = (path, fallback) => async (signal) => {
  try {
    const data = await request(path, { signal })
    return Array.isArray(data) ? data : fallback
  } catch (error) {
    if (error.name === 'AbortError') throw error
    console.warn(`[api] ${path} unavailable, using fallback data.`, error)
    return fallback
  }
}

export const getProjects = getList('/projects', FALLBACK_PROJECTS)
export const getSkills = getList('/skills', FALLBACK_SKILLS)

export const sendContact = (payload) =>
  request('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
