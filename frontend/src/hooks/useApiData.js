import { useEffect, useState } from 'react'

// โหลด list จาก fetcher(signal) และ cancel request เมื่อ component unmount
export function useApiData(fetcher) {
  const [data, setData] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    fetcher(controller.signal)
      .then(setData)
      .catch(() => {}) // fetcher จัดการ error เองแล้ว เหลือแค่ AbortError ตอน cleanup
    return () => controller.abort()
  }, [fetcher])

  return data
}
