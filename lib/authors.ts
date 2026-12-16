// The people whose names appear on Sheetah's articles and library pages.
//
// Mary's full bio and headshot come from her founder bio task (due Jan 8).
// Until then only her name and role show. Don't add credentials, titles or
// claims she hasn't written or approved.
//
// Reviewers are practitioners who check a page before it's marked reviewed.
// Add one only after they've said yes in writing to being named, and keep the
// date they agreed in `consented`.

export type Author = {
  id: string;
  name: string;
  role: string;
  /** Short bio, in the person's own approved words. Empty until approved. */
  bio: string;
  image?: string;
  /** Their own public profiles (website, Instagram, LinkedIn). */
  profiles: string[];
  /** For reviewers: the date they agreed to be named. */
  consented?: string;
};

export const AUTHORS: Author[] = [
  {
    id: "sheetah",
    name: "The Sheetah team",
    role: "Editors at Sheetah",
    bio: "",
    profiles: [],
  },
  {
    id: "mary",
    name: "Mary Abraham",
    role: "Founder of Sheetah",
    bio: "",
    profiles: [],
  },
];

export function authorById(id: string | undefined) {
  if (!id) return undefined;
  return AUTHORS.find((a) => a.id === id.trim().toLowerCase());
}

/** Person structured data for an author or reviewer. */
export function personSchema(a: Author) {
  if (a.id === "sheetah") return { "@type": "Organization", name: "Sheetah", url: undefined };
  return { "@type": "Person", name: a.name, jobTitle: a.role, description: a.bio || undefined, image: a.image, sameAs: a.profiles.length ? a.profiles : undefined };
}
