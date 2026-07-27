"use client";

import { useState } from "react";

/**
 * Renders /images/wac-logo.png when present, and falls back to an inline
 * globe mark (same brand colors) so the site never shows a broken image
 * before the real asset is dropped in.
 */
export default function LogoMark({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/images/wac-logo.png"
        alt="World Affairs Council logo"
        className={`w-auto object-contain ${className}`}
        style={{ height: size }}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="World Affairs Council logo"
    >
      <circle cx="50" cy="50" r="46" fill="#E8FBF3" />
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="#7FCCD4"
        strokeWidth="3"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="20"
        ry="46"
        fill="none"
        stroke="#7FCCD4"
        strokeWidth="2.5"
      />
      <path d="M6 38 H94 M6 62 H94 M4 50 H96" stroke="#7FCCD4" strokeWidth="2.5" />
      <path
        d="M50 50 C 30 42, 22 24, 34 14 C 50 20, 58 36, 50 50 Z"
        fill="#1DB87E"
      />
      <path
        d="M50 50 C 70 58, 78 76, 66 86 C 50 80, 42 64, 50 50 Z"
        fill="#158F5F"
      />
    </svg>
  );
}
