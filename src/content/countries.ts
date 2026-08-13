export interface CountryEntry {
  number: number;
  name: string;
  status: "Proposed";
  continent: string;
  coordinates: { lat: number; lng: number };
  flagEmoji: string;
}

export const PROPOSED_COUNTRIES: CountryEntry[] = [
  { number: 1, name: "India", status: "Proposed", continent: "Asia", coordinates: { lat: 20.59, lng: 78.96 }, flagEmoji: "🇮🇳" },
  { number: 2, name: "United States of America", status: "Proposed", continent: "North America", coordinates: { lat: 37.09, lng: -95.71 }, flagEmoji: "🇺🇸" },
  { number: 3, name: "United Arab Emirates", status: "Proposed", continent: "Asia", coordinates: { lat: 23.42, lng: 53.85 }, flagEmoji: "🇦🇪" },
  { number: 4, name: "United Kingdom", status: "Proposed", continent: "Europe", coordinates: { lat: 55.38, lng: -3.44 }, flagEmoji: "🇬🇧" },
  { number: 5, name: "Singapore", status: "Proposed", continent: "Asia", coordinates: { lat: 1.35, lng: 103.82 }, flagEmoji: "🇸🇬" },
  { number: 6, name: "Canada", status: "Proposed", continent: "North America", coordinates: { lat: 56.13, lng: -106.35 }, flagEmoji: "🇨🇦" },
  { number: 7, name: "Australia", status: "Proposed", continent: "Oceania", coordinates: { lat: -25.27, lng: 133.78 }, flagEmoji: "🇦🇺" },
  { number: 8, name: "Malaysia", status: "Proposed", continent: "Asia", coordinates: { lat: 4.21, lng: 101.98 }, flagEmoji: "🇲🇾" },
  { number: 9, name: "Mauritius", status: "Proposed", continent: "Africa", coordinates: { lat: -20.35, lng: 57.55 }, flagEmoji: "🇲🇺" },
  { number: 10, name: "South Africa", status: "Proposed", continent: "Africa", coordinates: { lat: -30.56, lng: 22.94 }, flagEmoji: "🇿🇦" },
  { number: 11, name: "Germany", status: "Proposed", continent: "Europe", coordinates: { lat: 51.17, lng: 10.45 }, flagEmoji: "🇩🇪" },
  { number: 12, name: "Netherlands", status: "Proposed", continent: "Europe", coordinates: { lat: 52.13, lng: 5.29 }, flagEmoji: "🇳🇱" },
  { number: 13, name: "Switzerland", status: "Proposed", continent: "Europe", coordinates: { lat: 46.82, lng: 8.23 }, flagEmoji: "🇨🇭" },
  { number: 14, name: "France", status: "Proposed", continent: "Europe", coordinates: { lat: 46.23, lng: 2.21 }, flagEmoji: "🇫🇷" },
  { number: 15, name: "Russia", status: "Proposed", continent: "Europe/Asia", coordinates: { lat: 61.52, lng: 105.32 }, flagEmoji: "🇷🇺" },
  { number: 16, name: "Fiji", status: "Proposed", continent: "Oceania", coordinates: { lat: -17.71, lng: 178.07 }, flagEmoji: "🇫🇯" },
  { number: 17, name: "Japan", status: "Proposed", continent: "Asia", coordinates: { lat: 36.20, lng: 138.25 }, flagEmoji: "🇯🇵" },
  { number: 18, name: "Brazil", status: "Proposed", continent: "South America", coordinates: { lat: -14.24, lng: -51.93 }, flagEmoji: "🇧🇷" },
];

export const CONTINENT_COLORS: Record<string, string> = {
  Asia: "#c8962c",
  Europe: "#b07d20",
  "North America": "#92651a",
  "South America": "#744e14",
  Africa: "#fbbf24",
  Oceania: "#fcd34d",
  "Europe/Asia": "#b07d20",
};
