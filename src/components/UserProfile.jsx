import Profile_Avatar from "../assets/Profile_Avatar.png";
import CategoryBadge from "./CategoryBadge";

function UserProfile({ image, name, size = "size-16", email, badges = [] }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`shrink-0 overflow-hidden rounded-full border border-border ${size}`}
      >
        <img
          src={image || Profile_Avatar}
          alt={`${name}'s Profile`}
          className="h-full w-full scale-[1.2] object-cover object-center"
        />
      </div>

      <div className="flex flex-col items-start">
        <span className="text-slate-700 font-medium text-base font-inter">
          {name}
        </span>
        {email && (
          <span className="text-sm text-slate-500 font-inter font-normal">
            {email}
          </span>
        )}
        {badges.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {badges.map((badge) => (
              <CategoryBadge key={badge} category={badge} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
