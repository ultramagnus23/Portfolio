// Edit this file to update the "Now" section. It drives both the homepage
// strip and the /now page. Change `lastUpdated` whenever you touch it.

export const nowLastUpdated = "December 2026";

export interface NowItem {
  heading: string;
  content: string;
}

export const now: NowItem[] = [
  {
    heading: "Working",
    content:
      "Founder's Office intern at Bharosa. Product Strategy Manager at Techmin and CTO of the Ministry of Academic Affairs, both at Ashoka.",
  },
  {
    heading: "Building",
    content: "Apex F1, HoloAgent and Internship Watchdog, plus plant telemetry for Airthra.",
  },
  {
    heading: "Researching",
    content:
      "Revising the media-in-the-loop holography manuscript, and planning the FoodSafe paper on disease burden from food contamination.",
  },
  {
    heading: "Studying",
    content: "Second year of CS and Entrepreneurship at Ashoka.",
  },
];
