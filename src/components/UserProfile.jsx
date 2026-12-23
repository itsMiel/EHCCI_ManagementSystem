import Profile_Avatar from "../assets/Profile_Avatar.png";

function UserProfile({
  image,
  name,
  email,
  size = "size-16",
  nameSize = "text-lg/tight",
  emailSize = "text-sm/tight",
  textGap = "gap-0",
  reverse = false,
}) {
  return (
    <div
      className={`flex items-center ${reverse ? "flex-row-reverse justify-between" : ""}`}
    >
      <div
        className={`shrink-0 overflow-hidden rounded-full border border-border ${size}`}
      >
        <img
          src={image || Profile_Avatar}
          alt={`${name}'s Profile`}
          className="h-full w-full scale-[1.2] object-cover object-center"
        />
      </div>

      <div className={`flex min-w-0 flex-col items-start ${textGap}`}>
        <span className={`text-slate-700 font-medium font-inter ${nameSize}`}>
          {name}
        </span>
        {email && (
          <span className={`text-slate-500 font-inter font-normal ${emailSize}`}>
            {email}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserProfile;