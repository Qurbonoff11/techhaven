import { Star } from 'lucide-react'

export default function Stars({ value }) {
  return <div className="flex">{[1, 2, 3, 4, 5].map(i => <Star key={i} size={11} className={i <= value ? 'fill-brand text-brand' : 'text-line'} />)}</div>
}
