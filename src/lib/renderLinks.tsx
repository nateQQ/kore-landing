import type { ReactNode } from "react";

const CHANTAM_URL = "https://chantampharma.com.vn/en/";

/**
 * Finds any mention of Chân Tâm / Chan Tam (with or without "Pharma")
 * and wraps it in an external link.
 */
const CHANTAM_PATTERNS = [
  "Chân Tâm Pharma",
  "Chan Tam Pharma",
  "Chân Tâm",
  "Chan Tam",
];

export function withChantamLink(
  text: string,
  linkClassName = "underline underline-offset-2 decoration-current/40 hover:decoration-current transition-all"
): ReactNode {
  for (const pattern of CHANTAM_PATTERNS) {
    const idx = text.indexOf(pattern);
    if (idx !== -1) {
      return (
        <>
          {text.slice(0, idx)}
          <a
            href={CHANTAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {pattern}
          </a>
          {text.slice(idx + pattern.length)}
        </>
      );
    }
  }
  return text;
}
