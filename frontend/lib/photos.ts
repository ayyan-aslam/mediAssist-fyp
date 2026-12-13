// High-resolution stock photos (Unsplash Licence: free for commercial use, no attribution required).
// Loaded from the Unsplash CDN; next/image serves the right size for each screen. They only illustrate:
// the people shown are not MediAssist AI users or staff. See public/images/CREDITS.md.
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=85`;

export type Photo = { src: string; width: number; height: number; alt: string };

export const PHOTOS = {
  consultation: {
    src: unsplash("photo-1631217868264-e5b90bb7e133"),
    width: 2400,
    height: 1600,
    alt: "A smiling doctor in a white coat talking to a patient in a clinic",
  },
  clinic: {
    src: unsplash("photo-1666886573531-48d2e3c2b684"),
    width: 2400,
    height: 1600,
    alt: "A doctor showing a patient something on a tablet",
  },
  patient: {
    src: unsplash("photo-1758691462863-9e1b8a863140"),
    width: 2400,
    height: 1600,
    alt: "A doctor consulting with a patient in an office",
  },
} satisfies Record<string, Photo>;
