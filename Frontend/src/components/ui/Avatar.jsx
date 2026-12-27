import { useState } from "react";
import { uploadUrl } from "../../utils/urls";

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-24 w-24 text-2xl",
};

export default function Avatar({ user, size = "md", className = "" }) {
  const [failedPath, setFailedPath] = useState(null);
  const avatarPath = user?.avatar_url || "";
  const showImage = Boolean(avatarPath) && failedPath !== avatarPath;

  const initials = (user?.name || user?.username || "?")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (showImage) {
    return (
      <img
        src={uploadUrl(avatarPath)}
        alt={`${user?.name || "Member"} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(avatarPath)}
        className={`shrink-0 rounded-[8px] border border-line object-cover ${sizes[size]} ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${user?.name || "Member"} initials`}
      className={`flex shrink-0 items-center justify-center rounded-[8px] border border-line bg-hero-tint font-bold text-nav ${sizes[size]} ${className}`}
    >
      {initials}
    </div>
  );
}
