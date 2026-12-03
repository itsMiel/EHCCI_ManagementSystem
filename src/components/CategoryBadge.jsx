import { badgeStyles, plainBadgeStyles } from '../data/categoryBadge'

function CategoryBadge({ category, className = '', variant = 'pill' }) {
  const isPlain = variant === 'plain'
  const style = isPlain
    ? plainBadgeStyles[category] ?? 'text-slate-700'
    : badgeStyles[category] ?? 'bg-slate-200 text-slate-700'

  return (
    <span
      className={`${isPlain ? 'text-xs font-medium' : 'rounded-full px-3 py-0.5 text-xs font-medium font-inter'} ${style} ${className}`}
    >
      {category}
    </span>
  )
}

export default CategoryBadge
