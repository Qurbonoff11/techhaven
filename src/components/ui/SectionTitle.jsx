import { Link } from 'react-router-dom'

export default function SectionTitle({ children, to, linkText = 'Barchasi' }) {
  return (
    <div className="mb-4 mt-10 flex items-center justify-between">
      <h2 className="font-display text-sm">{children}</h2>
      {to && <Link to={to} className="text-xs text-brand">{linkText}</Link>}
    </div>
  )
}
