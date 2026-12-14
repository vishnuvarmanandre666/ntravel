export const categories = [
  { name: "Domestic Tours", image: "/images/udaipur.jpg", blurb: "Palaces, peaks and coastlines, without leaving India.", icon: "map" },
  { name: "Temple & Pilgrimage Tours", image: "/images/thanjavur.jpg", blurb: "Unhurried darshan journeys to sacred places.", icon: "landmark" },
  { name: "Family Holidays", image: "/images/kerala.jpg", blurb: "Easy pacing for grandparents, parents and little ones.", icon: "users" },
  { name: "Corporate Tours", image: "/images/munnar.jpg", blurb: "Offsites, incentives and conferences that run on time.", icon: "briefcase" },
  { name: "Weekend Getaways", image: "/images/goa.jpg", blurb: "Leave Friday night, come home recharged.", icon: "compass" },
  { name: "Honeymoon Packages", image: "/images/kashmir.jpg", blurb: "Private stays and slow days for two.", icon: "heart" },
  { name: "Group Tours", image: "/images/golconda.jpg", blurb: "Friends, societies and schools, one comfortable coach.", icon: "bus" },
  { name: "Educational Tours", image: "/images/hampi.jpg", blurb: "School and college trips where history comes alive.", icon: "school" },
] as const;

export const categoryNames: string[] = categories.map((c) => c.name);
