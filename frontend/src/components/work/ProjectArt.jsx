const CHART_BARS = 8

const FinanceArt = () => (
  <div className="finance-art">
    <span>OVERVIEW / 2025</span>
    <strong>Make money<br /><i>make sense.</i></strong>
    <div className="chart-line">{Array.from({ length: CHART_BARS }, (_, i) => <b key={i} />)}</div>
    <div className="art-pill">+ 12.8% <small>THIS MONTH</small></div>
  </div>
)

const AfterglowArt = () => (
  <div className="afterglow-art">
    <span>AFTERGLOW®</span>
    <strong>Make<br />space for<br /><i>wonder.</i></strong>
    <div className="afterglow-sun" />
  </div>
)

const SignalArt = () => (
  <div className="signal-art">
    <span>API / SYSTEM STATUS</span>
    <div className="signal-ring" />
    <strong>SIGNAL<br /><em>IS CLEAR.</em></strong>
    <small>200 OK · ALL SYSTEMS NOMINAL</small>
  </div>
)

// ลำดับ = ตำแหน่งการ์ด; การ์ดที่เกินจากนี้ใช้ SignalArt
const ARTS = [FinanceArt, AfterglowArt]

export default function ProjectArt({ index, total }) {
  const Art = ARTS[index] ?? SignalArt
  return (
    <div className={`project-art art-${index + 1}`}>
      <div className="art-grid" />
      <Art />
      <span className="art-number">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
    </div>
  )
}
