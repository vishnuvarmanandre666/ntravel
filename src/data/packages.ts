/** SAMPLE itineraries and dates: replace with your real offers. */
export type TourPackage = {
  slug: string;
  destination: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  highlights: string[];
  dates: string[];
  itinerary: { day: string; plan: string }[];
};

export const packages: TourPackage[] = [
  {
    slug: "tirupati-darshan",
    destination: "Tirupati",
    title: "Tirumala Darshan Yatra",
    category: "Temple & Pilgrimage Tours",
    image: "/images/tirupati.jpg",
    duration: "2 Days / 1 Night",
    highlights: ["Overnight coach from Hyderabad", "Darshan planning help (subject to TTD availability)", "Padmavathi Temple, Tiruchanur", "Comfortable stay in Tirupati"],
    dates: ["2027-01-09", "2027-01-23", "2027-02-13", "2027-03-06"],
    itinerary: [
      { day: "Day 1", plan: "Depart Hyderabad in the evening and travel overnight to Tirupati." },
      { day: "Day 2", plan: "Freshen up, Tirumala darshan as per your slot, Tiruchanur, return journey." },
    ],
  },
  {
    slug: "srisailam-pilgrimage",
    destination: "Srisailam",
    title: "Srisailam Sacred Weekend",
    category: "Temple & Pilgrimage Tours",
    image: "/images/srisailam.jpg",
    duration: "2 Days / 1 Night",
    highlights: ["Mallikarjuna Jyotirlinga", "Nallamala forest drive", "Srisailam Dam viewpoint", "Sakshi Ganapathi Temple"],
    dates: ["2027-01-16", "2027-02-06", "2027-02-27", "2027-03-20"],
    itinerary: [
      { day: "Day 1", plan: "Morning departure, forest drive, temple darshan and evening at leisure." },
      { day: "Day 2", plan: "Dam viewpoint and nearby shrines, then return to Hyderabad." },
    ],
  },
  {
    slug: "araku-valley",
    destination: "Araku Valley",
    title: "Araku Hills & Coffee Trail",
    category: "Family Holidays",
    image: "/images/araku.jpg",
    duration: "3 Days / 2 Nights",
    highlights: ["Borra Caves", "Coffee museum and plantations", "Ghat road viewpoints", "Vizag beach evening"],
    dates: ["2027-01-14", "2027-02-11", "2027-03-11"],
    itinerary: [
      { day: "Day 1", plan: "Arrive in Visakhapatnam and relax by the beach." },
      { day: "Day 2", plan: "Drive up to Araku with Borra Caves and coffee plantations." },
      { day: "Day 3", plan: "Valley viewpoints, return to Vizag and onward journey." },
    ],
  },
  {
    slug: "goa-coast",
    destination: "Goa",
    title: "Goa Golden Coast",
    category: "Honeymoon Packages",
    image: "/images/goa.jpg",
    duration: "4 Days / 3 Nights",
    highlights: ["Beach-side stay", "Old Goa churches and Fontainhas", "Sunset river cruise", "Private transfers"],
    dates: ["2027-01-21", "2027-02-18", "2027-03-18"],
    itinerary: [
      { day: "Day 1", plan: "Arrival, check-in and an unhurried beach evening." },
      { day: "Day 2", plan: "North Goa forts and beaches." },
      { day: "Day 3", plan: "Old Goa, Fontainhas and a sunset cruise." },
      { day: "Day 4", plan: "Leisurely breakfast and departure." },
    ],
  },
  {
    slug: "kerala-backwaters",
    destination: "Kerala",
    title: "Kerala Hills & Backwaters",
    category: "Family Holidays",
    image: "/images/kerala.jpg",
    duration: "6 Days / 5 Nights",
    highlights: ["Munnar tea gardens", "Alleppey houseboat night", "Thekkady spice walk", "Fort Kochi heritage"],
    dates: ["2027-01-07", "2027-02-04", "2027-03-04"],
    itinerary: [
      { day: "Day 1", plan: "Arrive in Kochi and drive to Munnar." },
      { day: "Day 2", plan: "Tea gardens and viewpoints." },
      { day: "Day 3", plan: "Transfer to Thekkady, spice plantation walk." },
      { day: "Day 4", plan: "Board your Alleppey houseboat." },
      { day: "Day 5", plan: "Return to Fort Kochi for a heritage stroll." },
      { day: "Day 6", plan: "Departure." },
    ],
  },
  {
    slug: "kashmir-valleys",
    destination: "Kashmir",
    title: "Kashmir, Valley of Lakes",
    category: "Honeymoon Packages",
    image: "/images/kashmir.jpg",
    duration: "6 Days / 5 Nights",
    highlights: ["Houseboat on Dal Lake", "Gulmarg day trip", "Pahalgam meadows", "Mughal gardens"],
    dates: ["2027-03-13", "2027-04-10", "2027-05-08"],
    itinerary: [
      { day: "Day 1", plan: "Arrive in Srinagar, houseboat stay and shikara ride." },
      { day: "Day 2", plan: "Mughal gardens and old city." },
      { day: "Day 3", plan: "Gulmarg day trip." },
      { day: "Day 4", plan: "Drive to Pahalgam." },
      { day: "Day 5", plan: "Meadows and riverside, return to Srinagar." },
      { day: "Day 6", plan: "Departure." },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

export const upcoming = (dates: string[]) => {
  const today = new Date().toISOString().slice(0, 10);
  return dates.filter((d) => d >= today);
};
