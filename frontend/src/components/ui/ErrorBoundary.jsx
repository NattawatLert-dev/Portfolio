import { Component } from 'react'

// กัน error ของส่วนเสริม (เช่น WebGL ไม่รองรับ) ไม่ให้ทำทั้งเว็บล่ม
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
