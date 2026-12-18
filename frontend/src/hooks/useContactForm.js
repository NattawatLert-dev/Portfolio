import { useState } from 'react'
import { sendContact } from '@/services/api'

// status: 'idle' | 'sending' | 'sent' | 'error'
export function useContactForm() {
  const [status, setStatus] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget // อ่านก่อน await เพราะหลังจากนั้นจะเป็น null
    setStatus('sending')
    try {
      await sendContact(Object.fromEntries(new FormData(form)))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return { status, submit }
}
