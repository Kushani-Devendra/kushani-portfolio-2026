import React, { useEffect, useState } from "react";

interface Counts {
  views: number;
  hearts: number;
}

// Returns null when the counts can't be reached, so the page never shows
// a made-up number.
async function requestCounts(id: string, event?: "view" | "like" | "unlike") {
  try {
    const query = new URLSearchParams(event ? { id, event } : { id });
    const response = await fetch(`/api/counts?${query}`, {
      method: event ? "POST" : "GET",
    });
    return response.ok ? ((await response.json()) as Counts) : null;
  } catch {
    return null;
  }
}

// Storage throws when the browser blocks it.
function read(storage: () => Storage, key: string) {
  try {
    return storage().getItem(key) !== null;
  } catch {
    return false;
  }
}

function write(storage: () => Storage, key: string, on: boolean) {
  try {
    if (on) storage().setItem(key, "1");
    else storage().removeItem(key);
  } catch {}
}

const local = () => window.localStorage;
const session = () => window.sessionStorage;

const format = (value: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(value);

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ProtectedTag() {
  return (
    <span className="case-protected">
      <Icon>
        <rect x="4" y="11" width="16" height="10" rx="2.5" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </Icon>
      Protected
    </span>
  );
}

export function ProjectBadges({
  id,
  minutes,
  countView = true,
}: {
  id: string;
  minutes: number;
  /** Off where the project is only listed, not opened. */
  countView?: boolean;
}) {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [liked, setLiked] = useState(() => read(local, `liked:${id}`));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let current = true;
    // One view per visitor per browser session, so a refresh doesn't add more.
    const seen = !countView || read(session, `viewed:${id}`);
    if (!seen) write(session, `viewed:${id}`, true);
    requestCounts(id, seen ? undefined : "view").then(
      (result) => current && setCounts(result),
    );
    return () => {
      current = false;
    };
  }, [id, countView]);

  const toggle = async () => {
    const next = !liked;
    const before = counts;
    setSaving(true);
    setLiked(next);
    setCounts(before && { ...before, hearts: Math.max(0, before.hearts + (next ? 1 : -1)) });
    const result = await requestCounts(id, next ? "like" : "unlike");
    if (result) {
      write(local, `liked:${id}`, next);
      setCounts(result);
    } else {
      setLiked(!next);
      setCounts(before);
    }
    setSaving(false);
  };

  return (
    <div className="case-badges">
      <span>{minutes} min read</span>
      {counts && (
        <>
          <button
            type="button"
            aria-pressed={liked}
            aria-label={`Like this case study, ${counts.hearts} so far`}
            onClick={() => !saving && toggle()}
          >
            <Icon>
              <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
            </Icon>
            {format(counts.hearts)}
          </button>
          <span>
            <Icon>
              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
              <circle cx="12" cy="12" r="3" />
            </Icon>
            {format(counts.views)}
            <span>{counts.views === 1 ? "view" : "views"}</span>
          </span>
        </>
      )}
    </div>
  );
}
