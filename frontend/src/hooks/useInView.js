import { useEffect, useRef, useState } from 'react'

// คืน [ref, inView] — ใช้หยุดงานหนัก (เช่น WebGL) เมื่อ element ออกนอกหน้าจอ
export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
