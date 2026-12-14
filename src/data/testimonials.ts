/**
 * SAMPLE stories to show the layout. These are not real customers.
 * Replace with genuine, consented reviews and set `sample` to false.
 * `photo` accepts a path under /public, e.g. "/images/guests/name.jpg".
 */
export type Testimonial = { name: string; trip: string; rating: number; quote: string; photo?: string; sample: boolean };

export const testimonials: Testimonial[] = [
  { name: "Sample Guest One", trip: "Tirumala Darshan Yatra", rating: 5, sample: true, quote: "The overnight coach was spotless and the timing was planned around our darshan slot. My parents travelled without a single worry." },
  { name: "Sample Guest Two", trip: "Kerala Hills & Backwaters", rating: 5, sample: true, quote: "Tea gardens in the morning, a houseboat by night. Every transfer was waiting before we were. It felt effortless." },
  { name: "Sample Guest Three", trip: "Corporate offsite", rating: 4, sample: true, quote: "Forty of us, two days, one coordinator who had an answer for everything. We are already planning the next one." },
];
