# NATT//CORE — Portfolio Frontend

React 19 + Vite + Framer Motion + React Three Fiber

## Scripts

| คำสั่ง | ทำอะไร |
| --- | --- |
| `npm run dev` | dev server (proxy `/api` → `VITE_PROXY_TARGET`, default `http://localhost:8080`) |
| `npm run build` | build production ไปที่ `dist/` |
| `npm run lint` | ตรวจโค้ดด้วย ESLint |

## โครงสร้าง `src/`

```
config/content.js     เนื้อหา/ลิงก์ที่แก้บ่อย (อีเมล, เมนู, สถิติ About)
services/             เรียก API (api.js) + ข้อมูล fallback เมื่อ API ล่ม
hooks/                logic ที่ใช้ซ้ำ: useApiData, useContactForm, useInView
lib/                  helper เล็ก ๆ: format.js, motion.js (animation presets)
components/
  layout/             Navbar, Footer
  sections/           Hero, IntroBand, Work, About, Stack, Contact (1 ไฟล์ = 1 section)
  work/               ProjectCard, ProjectArt
  ui/                 ชิ้นส่วนเล็กที่ใช้ซ้ำ: Brand, Icons, SectionHeading, ErrorBoundary
  Orb.jsx             ฉาก 3D (lazy-load จาก Hero)
```

Import ใช้ alias `@/` แทน `src/` เช่น `import Brand from '@/components/ui/Brand'`

## Environment

| ตัวแปร | ค่า default | ใช้ทำอะไร |
| --- | --- | --- |
| `VITE_API_URL` | `/api` | base URL ของ API (ตอน build) |
| `VITE_PROXY_TARGET` | `http://localhost:8080` | ปลายทาง proxy ของ dev server |

## Docker

```bash
docker build --target dev  -t portfolio-fe:dev  .   # dev server :5173
docker build --target prod -t portfolio-fe:prod .   # nginx :80, proxy /api → backend:8080
```

Config ของ nginx อยู่ที่ `nginx.conf` ที่เดียว (ใช้ทั้งใน image และตอนแก้ไข)

## วิธีเพิ่มของใหม่

- **โปรเจกต์/สกิล** — เพิ่มที่ backend (หรือ `services/fallbackData.js` ตอนยังไม่มี API)
- **ภาพประกอบการ์ดโปรเจกต์** — เพิ่ม component ใน `ProjectArt.jsx` แล้วใส่ใน `ARTS`
- **Section ใหม่** — สร้างไฟล์ใน `components/sections/` แล้วใส่ใน `App.jsx`
