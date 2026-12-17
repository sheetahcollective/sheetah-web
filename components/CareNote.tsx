// Dec 17, 2026 (Mary): the "not a doctor" line lives in the footer on every page.
export const CARE_NOTE =
  "Sheetah suggests people, places and products. I'm not a doctor, or a medical, mental health or crisis service.";

export function CareNote({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <p className={`care-note care-note-${tone}`}>
      {CARE_NOTE}{" "}
      <strong>If you&apos;re in danger or thinking about ending your life, call or text 988 in the U.S., or 911 in an emergency.</strong>
    </p>
  );
}
