export type SearchResult = {
  id: string;
  name: string;
  kind: "Practitioner" | "Studio" | "Shop" | "Event";
  keyword: string;
  place: string;
  distance?: string;
  blurb: string;
  phone?: string;
  website?: string;
};

export type SearchResponse = {
  /** "sample" until a provider is connected, then "live". */
  mode: "sample" | "live";
  results: SearchResult[];
  provider?: string;
};
