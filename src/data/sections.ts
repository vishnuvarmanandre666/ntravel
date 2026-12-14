export const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** A menu entry can use a shorter label than the guide page it opens. */
export type Entry = { label: string; slug: string };
export type Section = { id: string; title: string; entries: Entry[] };

const section = (id: string, title: string, list: string): Section => ({
  id,
  title,
  entries: list.split("|").map((item) => {
    const [label, target = label] = item.split(">");
    return { label, slug: slugify(target) };
  }),
});

export const sections: Section[] = [
  section("north", "North India", "Agra|Auli|Chandigarh|Delhi|Dharamshala|Gulmarg|Himachal Pradesh|Jaipur|Jaisalmer|Jammu and Kashmir|Ladakh|Lucknow|Manali|Mussoorie|Nainital|Pahalgam|Punjab|Shimla|Srinagar|Uttarakhand|Uttar Pradesh"),
  section("south", "South India", "Alleppey|Araku Valley|Badami|Bangalore|Chennai|Chettinad|Chikmagalur|Coorg|Hampi|Hyderabad|Kanyakumari|Karnataka|Kerala|Kochi|Madurai|Munnar|Mysore|Ooty|Pondicherry|Srisailam|Tamil Nadu|Thekkady|Telangana|Vijayawada|Vizag|Wayanad|Yercaud"),
  section("east", "East India", "Bihar|Darjeeling|Jharkhand|Kolkata|Odisha|Puri|West Bengal"),
  section("west", "West India", "Ahmedabad|Dwarka|Goa|Gujarat|Jodhpur|Mahabaleshwar|Maharashtra|Mumbai|Nashik|North Goa|Pune|Rajasthan|Udaipur|Vadodara"),
  section("north-east", "North East", "Arunachal Pradesh|Assam|Gangtok|Guwahati|Manipur|Meghalaya|Mizoram|Nagaland|Pelling|Shillong|Sikkim|Tawang"),
  section("central", "Central India", "Bhopal|Chhattisgarh|Gwalior|Indore|Madhya Pradesh|Pachmarhi|Ujjain"),
  section("spiritual", "Spiritual", "Amritsar|Ayodhya|Haridwar & Rishikesh|Rameswaram|Shirdi|Tirupati"),
  section("honeymoon", "Honeymoon", "Andaman|Coorg|Darjeeling|Goa|Himachal>Himachal Pradesh|Kashmir>Jammu and Kashmir|Kerala|Kodaikanal|Manali|Munnar|Ooty|Shimla"),
  section("educational", "Educational", "Bangalore|Darjeeling|Goa|Kochi|Manali|Mysore"),
];
