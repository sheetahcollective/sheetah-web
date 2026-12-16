"use client";

import { useState } from "react";

/**
 * A form that isn't connected to anything yet. It never sends data anywhere;
 * on submit it only shows a note saying so. Connect it to Supabase later.
 */
export function PreviewForm({
  children,
  label,
  done = "Thanks. This form is a preview, so nothing was sent or saved yet.",
  className,
  style,
}: {
  children: React.ReactNode;
  label: string;
  done?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [sent, setSent] = useState(false);
  return (
    <form
      aria-label={label}
      className={className}
      style={style}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {children}
      {sent && (
        <p className="success" role="status">
          {done}
        </p>
      )}
    </form>
  );
}
