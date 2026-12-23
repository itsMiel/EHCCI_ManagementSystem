import {
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
  Church,
  Filter,
  MapPin,
  Menu,
  Search,
  User,
  Users,
} from "lucide-react";

const icons = {
  bars: Menu,
  bell: Bell,
  user: User,
  users: Users,
  chevrondown: ChevronDown,
  chevronright: ChevronRight,
  church: Church,
  search: Search,
  filter: Filter,
  calendar: Calendar,
  "map-pin": MapPin,
};

function Icon({ name, filled = false, ...props }) {
  if (name === "users" && filled) {
    return (
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="currentColor"
        aria-hidden="true"
        {...props}
      >
        <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M8 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
      </svg>
    );
  }

  const LucideIcon = icons[name];
  return <LucideIcon size="1em" {...props} />;
}

export default Icon;
