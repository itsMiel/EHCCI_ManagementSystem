import {
  Menu,
  Bell,
  User,
  Users,
  ChevronDown,
  Church,
  Search,
  Filter,
  Calendar,
  MapPin,
} from 'lucide-react'

const icons = {
  bars: Menu,
  bell: Bell,
  user: User,
  users: Users,
  chevrondown: ChevronDown,
  church: Church,
  search: Search,
  filter: Filter,
  calendar: Calendar,
  'map-pin': MapPin,
}

function Icon({ name, ...props }) {
  const LucideIcon = icons[name]
  return <LucideIcon size="1em" {...props} />
}

export default Icon