import { memo, useState } from "react";
import type { Team } from "../types";

type Props = {
  team: Team;
  className?: string;
  imgClassName?: string;
  label?: boolean;
};

function Flag({ team, className = "", imgClassName = "h-5 w-7", label = false }: Props) {
  const [failed, setFailed] = useState(false);

  const visual = failed ? (
    <span className="inline-flex min-w-7 justify-center text-lg leading-none" aria-hidden="true">
      {team.flagEmoji}
    </span>
  ) : (
    <img
      src={team.flagUrl}
      alt={`${team.name} flag`}
      className={`inline-block rounded-sm object-cover shadow-sm ${imgClassName}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );

  return (
    <span className={`inline-flex min-w-0 items-center gap-2 ${className}`}>
      {visual}
      {label && <span className="truncate">{team.name}</span>}
    </span>
  );
}

export default memo(Flag);
