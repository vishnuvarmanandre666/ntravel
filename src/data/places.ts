import { slugify } from "./sections";

/** Destination guide. Edit text here; photos are listed in place-photos.json. */
export type Place = {
  slug: string;
  name: string;
  area: string;
  bestTime: string;
  about: string;
  highlights: string[];
  note?: string;
};

type Row = [name: string, area: string, bestTime: string, about: string, highlights: string, note?: string];

const permit = "Indian visitors need an Inner Line Permit.";

const rows: Row[] = [
  // North India
  ["Agra", "Uttar Pradesh", "October to March", "Home of the Taj Mahal, Agra was a great capital of the Mughal empire. Its marble, red sandstone and riverside gardens still draw travellers from around the world.", "Taj Mahal|Agra Fort|Fatehpur Sikri|Mehtab Bagh", "The Taj Mahal is closed to visitors on Fridays."],
  ["Auli", "Uttarakhand", "December to February for snow, May to June for meadows", "A high Himalayan meadow above Joshimath, known for ski slopes and a wide view of Nanda Devi and its neighbours.", "Skiing slopes|Nanda Devi views|Gorson Bugyal trek|Oak and deodar forests"],
  ["Chandigarh", "Union Territory", "October to March", "India's best known planned city, laid out with Le Corbusier's geometry, broad green avenues and a relaxed lakeside life.", "Rock Garden|Sukhna Lake|Capitol Complex|Zakir Hussain Rose Garden"],
  ["Delhi", "National Capital Territory", "October to March", "The capital layers Mughal monuments, colonial boulevards and busy bazaars, with food to match every century of its history.", "Red Fort|Qutub Minar|Humayun's Tomb|India Gate"],
  ["Dharamshala", "Himachal Pradesh", "March to June and September to November", "A hill town beneath the Dhauladhar range. Upper Dharamshala, McLeod Ganj, is the home of the Dalai Lama.", "McLeod Ganj|Tsuglagkhang Complex|Bhagsu waterfall|Triund trek"],
  ["Gulmarg", "Jammu & Kashmir", "December to March for snow, May to September for meadows", "A bowl of flower meadows that becomes one of India's finest ski areas in winter.", "Gulmarg Gondola|Skiing|Apharwat views|Meadow walks"],
  ["Himachal Pradesh", "Northern Himalaya", "March to June and September to November", "A mountain state of apple orchards, deodar forests, monasteries and hill stations, from Shimla to the high desert of Spiti.", "Shimla|Manali|Dharamshala|Spiti Valley"],
  ["Jaipur", "Rajasthan", "October to March", "The Pink City pairs hilltop forts and royal observatories with lively markets for textiles, gems and crafts.", "Amber Fort|Hawa Mahal|City Palace|Jantar Mantar"],
  ["Jaisalmer", "Rajasthan", "November to February", "A golden sandstone town rising from the Thar Desert, with a living fort and evenings on the dunes.", "Jaisalmer Fort|Patwon Ki Haveli|Sam sand dunes|Gadisar Lake"],
  ["Jammu and Kashmir", "Union Territory", "April to October, December to February for snow", "Lakes, chinar-lined gardens, pine valleys and snow peaks, along with important shrines in the Jammu region.", "Dal Lake|Gulmarg|Pahalgam|Vaishno Devi", "Check current travel advisories before you book."],
  ["Ladakh", "Union Territory", "June to September", "A high-altitude desert of monasteries, turquoise lakes and some of the most dramatic mountain roads in the world.", "Pangong Lake|Nubra Valley|Thiksey Monastery|Khardung La", "Allow time to acclimatise to the altitude. Some areas need permits."],
  ["Lucknow", "Uttar Pradesh", "October to March", "The city of nawabs is loved for its courtly manners, grand imambaras, chikankari embroidery and Awadhi food.", "Bara Imambara|Rumi Darwaza|Hazratganj|Awadhi cuisine"],
  ["Manali", "Himachal Pradesh", "March to June, December to February for snow", "A riverside town in the Kullu Valley, ringed by cedar forests and snow peaks, and a favourite for families and couples.", "Solang Valley|Hadimba Temple|Atal Tunnel to Sissu|Old Manali"],
  ["Mussoorie", "Uttarakhand", "March to June and September to November", "A colonial-era hill station above Dehradun, with ridge walks and views over the Doon Valley.", "Mall Road|Kempty Falls|Gun Hill|Landour"],
  ["Nainital", "Uttarakhand", "March to June and September to November", "A lake town set among seven hills in Kumaon, made for boating and gentle evening strolls.", "Naini Lake|Naina Devi Temple|Snow View Point|Tiffin Top"],
  ["Pahalgam", "Jammu & Kashmir", "April to October", "A valley town where the Lidder river runs through pine forests and meadows, and a base for the Amarnath Yatra.", "Lidder river|Aru Valley|Betaab Valley|Chandanwari", "Check current travel advisories before you book."],
  ["Punjab", "North India", "October to March", "Green fields, gurdwaras, generous kitchens and vivid festivals in the land of five rivers.", "Golden Temple|Wagah Border ceremony|Anandpur Sahib|Punjabi food"],
  ["Shimla", "Himachal Pradesh", "March to June, December to January for snow", "The former summer capital of British India, with timbered buildings, forest walks and a heritage mountain railway.", "The Ridge|Mall Road|Kalka–Shimla Railway|Jakhu Temple"],
  ["Srinagar", "Jammu & Kashmir", "April to October", "Shikaras, houseboats and Mughal gardens around Dal Lake, against a ring of mountains.", "Dal Lake houseboats|Shalimar Bagh|Nishat Bagh|Shankaracharya Temple", "Check current travel advisories before you book."],
  ["Uttarakhand", "Northern Himalaya", "March to June and September to November", "Called Devbhoomi, the land of the gods, for its Char Dham shrines, holy rivers, hill stations and tiger country.", "Char Dham|Rishikesh|Jim Corbett National Park|Nainital"],
  ["Uttar Pradesh", "North India", "October to March", "A heartland of pilgrimage and history, stretching from the Taj Mahal to the ghats of Varanasi.", "Taj Mahal|Varanasi ghats|Ayodhya|Mathura and Vrindavan"],

  // South India
  ["Alleppey", "Kerala", "November to February", "Alappuzha's canals and lagoons are the classic setting for a night aboard a Kerala houseboat.", "Houseboat cruise|Vembanad Lake|Alappuzha Beach|Village canals"],
  ["Araku Valley", "Andhra Pradesh", "October to February", "Coffee plantations and tribal culture in the Eastern Ghats, reached by a scenic hill road or railway from Visakhapatnam.", "Borra Caves|Coffee Museum|Tribal Museum|Ghat viewpoints"],
  ["Badami", "Karnataka", "October to February", "Red sandstone cliffs hold rock-cut cave temples of the early Chalukyas, close to Pattadakal and Aihole.", "Badami cave temples|Agastya Lake|Pattadakal|Aihole"],
  ["Bangalore", "Karnataka", "October to February, pleasant most of the year", "Bengaluru blends gardens and palaces with a lively technology-city culture and mild weather.", "Lalbagh|Cubbon Park|Bangalore Palace|Visvesvaraya Museum"],
  ["Chennai", "Tamil Nadu", "November to February", "A coastal capital of temples, classical music and dance, colonial landmarks and a very long beach.", "Marina Beach|Kapaleeshwarar Temple|Government Museum|Mahabalipuram day trip"],
  ["Chettinad", "Tamil Nadu", "October to March", "A region of grand mansions, handmade tiles and one of South India's most celebrated cuisines.", "Heritage mansions|Athangudi tiles|Chettinad cuisine|Karaikudi antique market"],
  ["Chikmagalur", "Karnataka", "September to March", "Coffee estates and misty peaks in the Western Ghats, with good trails for walkers.", "Mullayanagiri|Baba Budangiri|Coffee estates|Hebbe Falls"],
  ["Coorg", "Karnataka", "October to March", "Kodagu's coffee slopes, waterfalls and forest stays make an easy, green escape.", "Abbey Falls|Raja's Seat|Dubare elephant camp|Namdroling Monastery"],
  ["Hampi", "Karnataka", "October to February", "The boulder-strewn ruins of the Vijayanagara capital, a UNESCO World Heritage Site beside the Tungabhadra.", "Virupaksha Temple|Vitthala Temple stone chariot|Lotus Mahal|Matanga Hill sunset"],
  ["Hyderabad", "Telangana", "October to February", "Our home city: Qutb Shahi and Nizam heritage, pearl bazaars, modern districts and famous biryani.", "Charminar|Golconda Fort|Chowmahalla Palace|Ramoji Film City"],
  ["Kanyakumari", "Tamil Nadu", "October to March", "India's southern tip, where three seas meet and both sunrise and sunset can be watched over water.", "Vivekananda Rock Memorial|Thiruvalluvar Statue|Bhagavathy Amman Temple|Sunset Point"],
  ["Karnataka", "South India", "October to February", "Palaces, ancient capitals, coffee hills, wildlife reserves and a long coastline in one state.", "Mysore|Hampi|Coorg|Gokarna"],
  ["Kerala", "South India", "September to March", "Backwaters, tea hills, spice gardens, beaches and Ayurveda along the Malabar coast.", "Alleppey backwaters|Munnar|Thekkady|Fort Kochi"],
  ["Kochi", "Kerala", "October to March", "A historic port where Chinese fishing nets, colonial streets and spice warehouses sit side by side.", "Chinese fishing nets|Fort Kochi|Mattancherry Palace|Paradesi Synagogue"],
  ["Madurai", "Tamil Nadu", "October to March", "One of India's oldest living cities, gathered around the towering gopurams of the Meenakshi temple.", "Meenakshi Amman Temple|Thirumalai Nayakkar Mahal|Gandhi Memorial Museum|Evening food streets"],
  ["Munnar", "Kerala", "September to May", "Rolling tea gardens, cool mist and mountain views high in the Western Ghats.", "Tea gardens|Eravikulam National Park|Mattupetty Dam|Top Station"],
  ["Mysore", "Karnataka", "October to February", "A royal city of palaces, sandalwood and silk, at its most splendid during Dasara.", "Mysore Palace|Chamundi Hills|Brindavan Gardens|St. Philomena's Cathedral"],
  ["Ooty", "Tamil Nadu", "October to June", "The queen of the Nilgiris: tea slopes, eucalyptus forests, gardens and the heritage toy train.", "Nilgiri Mountain Railway|Botanical Garden|Ooty Lake|Doddabetta Peak"],
  ["Pondicherry", "Puducherry", "October to March", "French-era streets painted in ochre and white, seaside promenades and quiet cafés.", "French Quarter|Promenade Beach|Sri Aurobindo Ashram|Auroville"],
  ["Tamil Nadu", "South India", "October to March", "A state of great temples, classical arts, hill stations and long eastern shores.", "Madurai|Thanjavur|Mahabalipuram|Ooty"],
  ["Thekkady", "Kerala", "September to May", "Gateway to the Periyar Tiger Reserve, with boat safaris and fragrant spice plantations.", "Periyar Lake boating|Spice plantations|Kalaripayattu shows|Forest walks"],
  ["Telangana", "South India", "October to February", "Kakatiya temples, forts, waterfalls and the heritage of Hyderabad.", "Ramappa Temple|Warangal Fort|Bogatha Waterfall|Yadadri Temple"],
  ["Vizag", "Andhra Pradesh", "October to March", "Visakhapatnam's beaches meet green hills, with a submarine museum on the seafront.", "RK Beach|Submarine Museum|Kailasagiri|Rushikonda Beach"],
  ["Wayanad", "Kerala", "October to May", "Forested hills, waterfalls and plantations, ideal for nature lovers.", "Edakkal Caves|Banasura Sagar Dam|Chembra Peak|Wayanad Wildlife Sanctuary"],
  ["Yercaud", "Tamil Nadu", "October to June", "A calm, affordable hill station in the Shevaroy Hills, close to Salem.", "Yercaud Lake|Lady's Seat|Killiyur Falls|Coffee plantations"],
  ["Srisailam", "Andhra Pradesh", "October to February", "A Jyotirlinga and Shakti Peetha shrine deep in the Nallamala forest, above the Krishna river gorge.", "Mallikarjuna Temple|Srisailam Dam|Sakshi Ganapathi|Forest drive"],
  ["Vijayawada", "Andhra Pradesh", "October to February", "A riverside city watched over by the Kanaka Durga temple, with cave temples close by.", "Kanaka Durga Temple|Prakasam Barrage|Undavalli Caves|Bhavani Island"],

  // East India
  ["Bihar", "East India", "October to March", "Where the Buddha found enlightenment, and where the ancient university of Nalanda once taught the world.", "Bodh Gaya|Nalanda ruins|Rajgir|Patna Sahib"],
  ["Darjeeling", "West Bengal", "March to May and October to December", "Tea estates, a heritage toy train and sunrise views of Kanchenjunga.", "Tiger Hill sunrise|Darjeeling Himalayan Railway|Tea gardens|Himalayan Mountaineering Institute"],
  ["Jharkhand", "East India", "October to March", "A green plateau of waterfalls, forests and the Baidyanath Jyotirlinga at Deoghar.", "Baidyanath Temple|Hundru Falls|Betla National Park|Netarhat"],
  ["Kolkata", "West Bengal", "October to March", "A city of literature, colonial architecture, sweets and the unforgettable Durga Puja.", "Victoria Memorial|Howrah Bridge|Dakshineswar Temple|Indian Museum"],
  ["Odisha", "East India", "October to March", "Temple architecture, a long coastline, Chilika lagoon and rich craft traditions.", "Konark Sun Temple|Jagannath Temple|Chilika Lake|Lingaraj Temple"],
  ["Puri", "Odisha", "October to March", "A sacred seaside town, home of Lord Jagannath and the great Rath Yatra.", "Jagannath Temple|Puri Beach|Konark day trip|Raghurajpur craft village"],
  ["West Bengal", "East India", "October to March", "From Himalayan tea hills to the Sundarbans mangroves, with Kolkata's culture at its centre.", "Darjeeling|Sundarbans|Kolkata|Shantiniketan"],

  // West India
  ["Ahmedabad", "Gujarat", "November to February", "India's first UNESCO World Heritage City, with carved old neighbourhoods and Gandhi's riverside ashram.", "Sabarmati Ashram|Adalaj Stepwell|Old city heritage walk|Kankaria Lake"],
  ["Dwarka", "Gujarat", "October to March", "Krishna's ancient city on the Arabian Sea, one of the four Char Dham of India.", "Dwarkadhish Temple|Bet Dwarka|Nageshvara Jyotirlinga|Gomti Ghat"],
  ["Goa", "West Coast", "November to February", "Golden beaches, Portuguese-era churches, spice farms and an easy pace of life.", "Beaches|Old Goa churches|Fort Aguada|Dudhsagar Falls"],
  ["Gujarat", "West India", "October to March", "White salt desert, Asiatic lions, stepwells and great pilgrimage towns.", "Rann of Kutch|Gir National Park|Statue of Unity|Somnath Temple"],
  ["Jodhpur", "Rajasthan", "October to March", "The Blue City spreads out below the mighty walls of Mehrangarh.", "Mehrangarh Fort|Jaswant Thada|Umaid Bhawan Palace|Clock Tower market"],
  ["Mahabaleshwar", "Maharashtra", "October to June", "A Western Ghats hill station of valley viewpoints and strawberry farms.", "Arthur's Seat|Venna Lake|Mapro strawberry farms|Pratapgad Fort"],
  ["Maharashtra", "West India", "October to February", "Cave temples, sea forts, hill stations and the energy of Mumbai.", "Ajanta and Ellora Caves|Mumbai|Lonavala|Shirdi"],
  ["Mumbai", "Maharashtra", "November to February", "The city by the sea, with grand Victorian stations, film culture and Marine Drive at night.", "Gateway of India|Marine Drive|Elephanta Caves|Chhatrapati Shivaji Terminus"],
  ["Nashik", "Maharashtra", "October to March", "A sacred city on the Godavari that is also known for its vineyards.", "Trimbakeshwar Temple|Panchavati|Sula vineyards|Pandavleni Caves"],
  ["North Goa", "Goa", "November to February", "The livelier side of Goa: well-known beaches, sea forts and night markets.", "Calangute and Baga|Fort Aguada|Chapora Fort|Anjuna flea market"],
  ["Pune", "Maharashtra", "October to February", "A historic Maratha city with a young, cultured character and easy hill excursions.", "Shaniwar Wada|Aga Khan Palace|Sinhagad Fort|Dagadusheth Ganapati"],
  ["Rajasthan", "West India", "October to March", "Forts, palaces, desert camps and colour in every bazaar.", "Jaipur|Udaipur|Jodhpur|Jaisalmer"],
  ["Udaipur", "Rajasthan", "September to March", "The city of lakes, where white palaces shine on still water. A favourite for couples.", "City Palace|Lake Pichola boat ride|Jag Mandir|Sajjangarh"],
  ["Vadodara", "Gujarat", "October to March", "A cultured city of the Gaekwads, with a magnificent palace and museums.", "Laxmi Vilas Palace|Sayaji Baug|Champaner-Pavagadh|Navratri garba"],

  // North East
  ["Arunachal Pradesh", "North East India", "October to April", "Deep valleys, monasteries and many distinct tribal cultures where India greets the sunrise.", "Tawang|Ziro Valley|Sela Pass|Namdapha National Park", permit],
  ["Assam", "North East India", "November to April", "Tea gardens, the vast Brahmaputra and the one-horned rhinoceros of Kaziranga.", "Kaziranga National Park|Kamakhya Temple|Majuli island|Tea estates"],
  ["Gangtok", "Sikkim", "March to June and October to December", "Sikkim's clean, hilly capital, with monasteries and Kanchenjunga on the horizon.", "MG Marg|Rumtek Monastery|Tsomgo Lake|Nathula Pass", "Tsomgo Lake and Nathula need permits."],
  ["Guwahati", "Assam", "October to April", "The gateway to the North East, on the banks of the Brahmaputra.", "Kamakhya Temple|Umananda Island|River cruise|Assam State Museum"],
  ["Manipur", "North East India", "October to March", "A valley of floating wetlands, classical dance and a proud sporting tradition.", "Loktak Lake|Keibul Lamjao National Park|Kangla Fort|Ima Keithel market", "Check current travel advisories carefully. " + permit],
  ["Meghalaya", "North East India", "October to May", "The abode of clouds: living root bridges, waterfalls, caves and very clear rivers.", "Living root bridges|Cherrapunji|Umngot river at Dawki|Mawlynnong"],
  ["Mizoram", "North East India", "October to March", "Blue hills, bamboo forests and warm Mizo hospitality.", "Aizawl|Vantawng Falls|Phawngpui peak|Reiek", permit],
  ["Nagaland", "North East India", "October to April", "Hill villages and rich Naga traditions, celebrated each December at the Hornbill Festival.", "Hornbill Festival|Kohima War Cemetery|Dzukou Valley|Khonoma village", permit],
  ["Pelling", "Sikkim", "March to May and October to December", "A quiet ridge town with close views of Kanchenjunga.", "Pemayangtse Monastery|Rabdentse ruins|Sky walk|Khecheopalri Lake"],
  ["Shillong", "Meghalaya", "October to May", "A hill city of pine trees, lakes, waterfalls and live music.", "Umiam Lake|Elephant Falls|Ward's Lake|Police Bazar"],
  ["Sikkim", "North East India", "March to June and October to December", "A small Himalayan state of high lakes, monasteries and rhododendron valleys.", "Gangtok|Yumthang Valley|Gurudongmar Lake|Pelling", "Some areas need permits."],
  ["Tawang", "Arunachal Pradesh", "March to June and September to October", "A high mountain town around one of India's largest monasteries.", "Tawang Monastery|Sela Pass|Madhuri Lake|War Memorial", permit],

  // Central India
  ["Bhopal", "Madhya Pradesh", "October to March", "A city of lakes, mosques and museums, with Sanchi a short drive away.", "Upper Lake|Sanchi Stupa|Bhimbetka rock shelters|Tribal Museum"],
  ["Chhattisgarh", "Central India", "October to February", "Wide waterfalls, dense forests and ancient temples.", "Chitrakote Falls|Sirpur|Kanger Valley National Park|Bhoramdeo Temple"],
  ["Gwalior", "Madhya Pradesh", "October to March", "A hilltop fort, royal palaces and a deep musical heritage.", "Gwalior Fort|Jai Vilas Palace|Sas Bahu Temple|Tansen's Tomb"],
  ["Indore", "Madhya Pradesh", "October to March", "A food lover's city and the base for Ujjain, Omkareshwar and Mandu.", "Rajwada|Sarafa night food market|Lal Bagh Palace|Omkareshwar excursion"],
  ["Madhya Pradesh", "Central India", "October to March", "The heart of India: tiger reserves, temple art and two Jyotirlingas.", "Khajuraho|Kanha and Bandhavgarh|Ujjain|Sanchi"],
  ["Pachmarhi", "Madhya Pradesh", "October to June", "The hill station of the Satpura range, with waterfalls, caves and forest views.", "Bee Falls|Pandav Caves|Dhoopgarh sunset|Jata Shankar"],
  ["Ujjain", "Madhya Pradesh", "October to March", "An ancient holy city on the Shipra, home of the Mahakaleshwar Jyotirlinga.", "Mahakaleshwar Temple|Mahakal Lok|Ram Ghat aarti|Kal Bhairav Temple"],

  // Spiritual
  ["Amritsar", "Punjab", "October to March", "The holiest city of Sikhism, where the Golden Temple's langar welcomes everyone.", "Golden Temple|Jallianwala Bagh|Wagah Border ceremony|Partition Museum"],
  ["Ayodhya", "Uttar Pradesh", "October to March", "The birthplace of Lord Rama, on the banks of the Sarayu.", "Ram Mandir|Hanuman Garhi|Kanak Bhawan|Sarayu aarti"],
  ["Haridwar & Rishikesh", "Uttarakhand", "September to April", "Twin holy towns where the Ganga leaves the mountains, known for evening aarti and yoga.", "Har Ki Pauri aarti|Lakshman Jhula area|Ashrams and yoga|River rafting"],
  ["Rameswaram", "Tamil Nadu", "October to April", "An island pilgrimage town with a Jyotirlinga and long, pillared temple corridors.", "Ramanathaswamy Temple|Pamban Bridge|Dhanushkodi|Agni Theertham"],
  ["Shirdi", "Maharashtra", "October to March", "The town of Sai Baba, visited by devotees of all faiths.", "Sai Baba Samadhi Mandir|Dwarkamai|Chavadi|Shani Shingnapur excursion"],
  ["Tirupati", "Andhra Pradesh", "September to March", "Base for Tirumala, the hill shrine of Sri Venkateswara and one of the most visited temples in the world.", "Tirumala Temple|Padmavathi Temple|Srikalahasti|Talakona Falls", "Darshan slots are subject to TTD availability."],

  // Extra honeymoon places
  ["Andaman", "Andaman & Nicobar Islands", "October to May", "Clear water, coral reefs and white beaches in the Bay of Bengal.", "Radhanagar Beach|Cellular Jail|Snorkelling and diving|Neil Island"],
  ["Kodaikanal", "Tamil Nadu", "October to June", "A misty hill station around a star-shaped lake in the Palani Hills.", "Kodai Lake|Coaker's Walk|Pillar Rocks|Bryant Park"],
];

export const places: Place[] = rows.map(([name, area, bestTime, about, highlights, note]) => ({
  slug: slugify(name),
  name,
  area,
  bestTime,
  about,
  highlights: highlights.split("|"),
  note,
}));

const bySlug = new Map(places.map((p) => [p.slug, p]));
export const getPlace = (slug: string) => bySlug.get(slug);
