export default function SectionHeading({ index, title, children }) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-index">{index}</span>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </div>
  )
}
