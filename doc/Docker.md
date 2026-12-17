# วิธีรันด้วย Docker

## Dev (เขียนโค้ด)
```bash
docker compose --profile dev up --build
```
- Frontend: http://localhost:5173 (แก้โค้ดแล้วอัปเดตเอง)
- Backend: http://localhost:8080 (debug ที่พอร์ต 5005)
- แก้ Java แล้วต้อง restart: `docker compose --profile dev restart backend-dev`
- เพิ่ม package ใน package.json: `docker compose --profile dev up --build -V`

## Prod (ขึ้นเซิร์ฟเวอร์)
```bash
docker compose --profile prod up -d --build
```
- เว็บ: http://localhost (พอร์ต 80) — backend เข้าถึงผ่าน `/api/` เท่านั้น

## คำสั่งที่ใช้บ่อย
| ทำอะไร | คำสั่ง |
|---|---|
| ดู log | `docker compose --profile dev logs -f` |
| หยุด | `docker compose --profile dev down` |
| หยุด + ล้าง cache | `docker compose --profile dev down -v` |

เปลี่ยน `dev` เป็น `prod` สำหรับโหมด Prod

## หมายเหตุ
- React ต้องเรียก API ผ่าน `/api/...` และ controller ฝั่ง Spring ต้อง map ขึ้นต้นด้วย `/api`
- พอร์ตชนกัน: เปลี่ยนเลขฝั่งซ้ายใน `docker-compose.yml` เช่น `"8081:8080"`