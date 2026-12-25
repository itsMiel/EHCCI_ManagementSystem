import { badgeStyles, plainBadgeStyles } from "../data/categoryBadge";

function CategoryBadge({ category, className = "", variant = "pill" }) {
  const isPlain = variant === "plain";
  const isActive = category === "Active";
  const style = isPlain
    ? (plainBadgeStyles[category] ?? "text-slate-700")
    : (badgeStyles[category] ?? "bg-slate-200 text-slate-700");

  return (
    <span
      className={`${isPlain ? "text-xs font-medium font-manrope" : "rounded-full px-3 py-0.5 text-xs font-medium font-manrope"} ${isActive ? "inline-flex items-center gap-1.5" : ""} ${style} ${className}`}
    >
      {isActive && (
        <span
          aria-hidden="true"
          className="size-1 rounded-full bg-green-500"
        />
      )}
      {category}
    </span>
  );
}

export default CategoryBadge;
