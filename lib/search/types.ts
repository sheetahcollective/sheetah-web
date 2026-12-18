export type SearchResult = {
  id: string;
  name: string;
  kind: "Practitioner" | "Studio" | "Shop" | "Event" | "Retreat" | "Lodging";
  keyword: string;
  place: string;
  distance?: string;
  blurb: string;
  phone?: string;
  website?: string;
  /** The site the result is on, like "eventbrite.com" (live web results only). */
  site?: string;
  /** The business's own image as the search service sent it. Shown first; a Sheetah photo stands in when there's none. */
  photo?: string;
};

export type SearchResponse = {
  /** "sample" until a provider is connected, then "live". */
  mode: "sample" | "live";
  results: SearchResult[];
  provider?: string;
};
