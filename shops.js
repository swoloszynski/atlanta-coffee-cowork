// The coffee shops. Edit them in /secret-admin-mode, which exports a new copy of this file.
// null means unknown, or closed that day for hours.
const SHOPS = [
  {
    "name": "Academy Coffee",
    "address": "1019 Virginia Ave NE, Atlanta, GA 30306",
    "lat": 33.78232,
    "lng": -84.35391,
    "hours": {
      "mon": "8am-7pm",
      "tue": "8am-7pm",
      "wed": "8am-7pm",
      "thu": "8am-7pm",
      "fri": "8am-7pm",
      "sat": "8am-7pm",
      "sun": "8am-7pm"
    },
    "neighborhood": "Virginia-Highland",
    "status": "To visit - not vetted",
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 14,
      "bike": 42,
      "beltline": 58
    },
    "membership": "No"
  },
  {
    "name": "Ash Coffee",
    "address": "1189 Virginia Ave NE, Atlanta, GA 30306",
    "lat": 33.77988,
    "lng": -84.34914,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "8am-5pm",
      "sun": "8am-5pm"
    },
    "neighborhood": "Virginia-Highland",
    "status": "To visit - not vetted",
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": "Often crowded",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "Bakery",
      "Hot breakfast bites"
    ],
    "price": null,
    "parking": null,
    "bike": null,
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 15,
      "bike": 41,
      "beltline": 58
    },
    "membership": "No"
  },
  {
    "name": "Aurora Coffee",
    "address": "468 Moreland Ave NE, Atlanta, GA 30307",
    "lat": 33.767,
    "lng": -84.34946,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-7pm",
      "sat": "7am-7pm",
      "sun": "7am-7pm"
    },
    "neighborhood": "Little Five Points",
    "status": "Sam's favorite",
    "vibes": "Basic",
    "lighting": "Regular",
    "plants": "No plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Good decaf options",
    "boba": "No",
    "food": [
      "Small bites",
      "Bakery"
    ],
    "price": "Under $6",
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "Best (and cheapest) drink is a decaf kona bear!",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 36,
      "beltline": 54
    },
    "membership": "No"
  },
  {
    "name": "Bellwood Coffee, EAV",
    "address": "1336 Glenwood Ave SE, Atlanta, GA 30316",
    "lat": 33.74039,
    "lng": -84.34379,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "8am-6pm",
      "sun": "8am-6pm"
    },
    "neighborhood": "East Atlanta Village",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "Lots of plants",
    "wifi": "Has wifi",
    "outlets": null,
    "busy": "Normal",
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Nooks",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites",
      "Bakery",
      "Hot breakfast bites"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 39,
      "beltline": 39
    },
    "membership": "No"
  },
  {
    "name": "Chrome Yellow",
    "address": "501 Edgewood Ave SE, Atlanta, GA 30312",
    "lat": 33.75393,
    "lng": -84.37101,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "8am-5pm",
      "sun": "8am-5pm"
    },
    "neighborhood": "Old Fourth Ward",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "No plants",
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Nooks",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 27,
      "beltline": 46
    },
    "membership": "No"
  },
  {
    "name": "Coffee Man",
    "address": "601 N Central Ave, Hapeville, GA 30354",
    "lat": 33.65892,
    "lng": -84.40875,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "8am-2pm",
      "sun": "8am-2pm"
    },
    "neighborhood": "Hapeville",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery",
      "Hot breakfast bites"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 15,
      "bike": 38,
      "beltline": null
    },
    "membership": "No"
  },
  {
    "name": "Costa Coffee",
    "address": "1020 White St SW Ste 5, Atlanta, GA 30310",
    "lat": 33.73146,
    "lng": -84.42092,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "8am-6pm",
      "sun": "8am-6pm"
    },
    "neighborhood": "West End",
    "status": null,
    "vibes": "Franchise",
    "lighting": "Regular",
    "plants": "No plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Couches",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites",
      "Bakery",
      "Hot breakfast bites"
    ],
    "price": "Under $6",
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 5,
      "bike": 9,
      "beltline": null
    },
    "membership": "No"
  },
  {
    "name": "CreateATL",
    "address": "900 Murphy Ave SW, Atlanta, GA 30310",
    "lat": 33.73031,
    "lng": -84.41401,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "7am-6pm",
      "sun": "7am-6pm"
    },
    "neighborhood": "Adair Park",
    "status": null,
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Couches",
      "Outdoor"
    ],
    "layout": "Nooks",
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "Sassy's Café is open to everyone. Coworking takes a day pass, or comes with some café purchases.",
    "photo": null,
    "minutes": {
      "drive": 8,
      "bike": 14,
      "beltline": null
    },
    "membership": "No"
  },
  {
    "name": "Cultured South",
    "address": "1038 White St SW, Atlanta, GA 30310",
    "lat": 33.73178,
    "lng": -84.42209,
    "hours": {
      "mon": null,
      "tue": "11am-7pm",
      "wed": "11am-7pm",
      "thu": "11am-7pm",
      "fri": "11am-7pm",
      "sat": "11am-7pm",
      "sun": "11am-7pm"
    },
    "neighborhood": "West End",
    "status": "Sam's favorite",
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": null,
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Meals"
    ],
    "price": null,
    "parking": "Easy",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 5,
      "bike": 9,
      "beltline": null
    },
    "membership": "No"
  },
  {
    "name": "Daily Dose Coffee",
    "address": "907 Memorial Dr SE Ste 112, Atlanta, GA 30316",
    "lat": 33.74573,
    "lng": -84.35795,
    "hours": {
      "mon": "7am-8pm",
      "tue": "7am-8pm",
      "wed": "7am-8pm",
      "thu": "7am-8pm",
      "fri": "7am-8pm",
      "sat": "8am-7pm",
      "sun": "8am-7pm"
    },
    "neighborhood": "Reynoldstown",
    "status": null,
    "vibes": "Modern",
    "lighting": "Dark",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": null,
    "price": "Under $6",
    "parking": "Difficult",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 31,
      "beltline": 38
    },
    "membership": "No"
  },
  {
    "name": "Dancing Goats, Ponce City Market",
    "address": "650 North Ave NE, Atlanta, GA 30308",
    "lat": 33.77151,
    "lng": -84.3674,
    "hours": {
      "mon": "6:30am-7pm",
      "tue": "6:30am-7pm",
      "wed": "6:30am-7pm",
      "thu": "6:30am-7pm",
      "fri": "6:30am-7pm",
      "sat": "7am-7pm",
      "sun": "7am-7pm"
    },
    "neighborhood": "Old Fourth Ward",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Couches",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": null,
    "price": "Under $6",
    "parking": "Difficult",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 35,
      "beltline": 53
    },
    "membership": "No"
  },
  {
    "name": "Drip",
    "address": "928 Garrett St B, Atlanta, GA 30316",
    "lat": 33.74067,
    "lng": -84.35725,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "8am-6pm",
      "sun": "8am-6pm"
    },
    "neighborhood": "Glenwood Park",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Limited",
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Couches",
      "Outdoor"
    ],
    "layout": "Nooks",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites",
      "Bakery"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 35,
      "beltline": 35
    },
    "membership": "No"
  },
  {
    "name": "East Pole Coffee Co.",
    "address": "676 N Highland Ave NE, Atlanta, GA 30306",
    "lat": 33.77284,
    "lng": -84.35278,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "8am-6pm",
      "sun": "8am-6pm"
    },
    "neighborhood": "Poncey-Highland",
    "status": "Sam's favorite",
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Limited",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": null,
    "price": null,
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 37,
      "beltline": 55
    },
    "membership": "No"
  },
  {
    "name": "Finca to Filter at Side Saddle",
    "address": "680 Hamilton Ave SE, Atlanta, GA 30312",
    "lat": 33.72697,
    "lng": -84.36561,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "7am-3pm",
      "sun": "7am-3pm"
    },
    "neighborhood": "Boulevard Heights",
    "status": "Sam's favorite",
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": null,
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery",
      "Meals"
    ],
    "price": "$6 to $7",
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 28,
      "beltline": 28
    },
    "membership": "No"
  },
  {
    "name": "For Five Coffee",
    "address": "1105 W Peachtree St NW, Atlanta, GA 30309",
    "lat": 33.78463,
    "lng": -84.38768,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "7am-6pm",
      "sun": "7am-6pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": "Modern",
    "lighting": "Lots of natural light",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery",
      "Hot breakfast bites",
      "Meals"
    ],
    "price": "Over $7",
    "parking": "Difficult",
    "bike": "Not realistic",
    "notes": "Amazing light, incredible soup! Very difficult to find free parking.",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 34,
      "beltline": 64
    },
    "membership": "No"
  },
  {
    "name": "Foxtail Coffee, Midtown",
    "address": "811 Peachtree St NE Unit 5, Atlanta, GA 30308",
    "lat": 33.7769,
    "lng": -84.38361,
    "hours": {
      "mon": "6am-6pm",
      "tue": "6am-6pm",
      "wed": "6am-6pm",
      "thu": "6am-6pm",
      "fri": "6am-6pm",
      "sat": "6am-6pm",
      "sun": "6am-6pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": "Basic",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Limited",
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites",
      "Bakery"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 32,
      "beltline": 63
    },
    "membership": "No"
  },
  {
    "name": "Haraz Coffee House",
    "address": "930 Spring St NW, Atlanta, GA 30309",
    "lat": 33.78004,
    "lng": -84.38914,
    "hours": {
      "mon": "8am-10pm",
      "tue": "8am-10pm",
      "wed": "8am-10pm",
      "thu": "8am-10pm",
      "fri": "8am-12am",
      "sat": "8am-12am",
      "sun": "8am-12am"
    },
    "neighborhood": "Midtown",
    "status": "Sam's favorite",
    "vibes": "Modern",
    "lighting": "Regular",
    "plants": "No plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Often crowded",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Good decaf options",
    "boba": "No",
    "food": [
      "Small bites"
    ],
    "price": "Over $7",
    "parking": "Difficult",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 33,
      "beltline": 63
    },
    "membership": "No"
  },
  {
    "name": "Harbor Coffee",
    "address": "331 Elizabeth St NE Ste C, Atlanta, GA 30307",
    "lat": 33.76352,
    "lng": -84.35853,
    "hours": {
      "mon": "8am-4pm",
      "tue": "8am-4pm",
      "wed": "8am-4pm",
      "thu": "8am-4pm",
      "fri": "8am-4pm",
      "sat": "8am-4pm",
      "sun": "8am-4pm"
    },
    "neighborhood": "Inman Park",
    "status": null,
    "vibes": null,
    "lighting": null,
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": null,
    "layout": null,
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": null,
    "parking": null,
    "bike": null,
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 32,
      "beltline": 47
    },
    "membership": "No"
  },
  {
    "name": "Java Lords",
    "address": "1105 Euclid Ave NE, Atlanta, GA 30307",
    "lat": 33.76381,
    "lng": -84.35093,
    "hours": {
      "mon": "7am-2am",
      "tue": "7am-2am",
      "wed": "7am-2am",
      "thu": "7am-2am",
      "fri": "7am-2am",
      "sat": "8am-2am",
      "sun": "8am-12am"
    },
    "neighborhood": "Little Five Points",
    "status": null,
    "vibes": "Basic",
    "lighting": "Dark",
    "plants": "No plants",
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 34,
      "beltline": 52
    },
    "membership": "No"
  },
  {
    "name": "Joe's Coffeehouse, EAV",
    "address": "510 Flat Shoals Ave SE, Atlanta, GA 30316",
    "lat": 33.74037,
    "lng": -84.34545,
    "hours": {
      "mon": "8am-5pm",
      "tue": "8am-5pm",
      "wed": "8am-5pm",
      "thu": "8am-5pm",
      "fri": "8am-5pm",
      "sat": "8am-5pm",
      "sun": "8am-5pm"
    },
    "neighborhood": "East Atlanta Village",
    "status": null,
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": [
      "Tables"
    ],
    "layout": "Nooks",
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": null,
    "parking": "Difficult",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 39,
      "beltline": 39
    },
    "membership": "No"
  },
  {
    "name": "Land of a Thousand Hills, Peachtree St",
    "address": "715 Peachtree St NE #101, Atlanta, GA 30308",
    "lat": 33.77406,
    "lng": -84.38449,
    "hours": {
      "mon": "7am-5pm",
      "tue": "7am-5pm",
      "wed": "7am-5pm",
      "thu": "7am-5pm",
      "fri": "7am-5pm",
      "sat": "8am-3pm",
      "sun": "8am-3pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": null,
    "lighting": null,
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": null,
    "layout": null,
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": "Over $7",
    "parking": null,
    "bike": null,
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 30,
      "beltline": 63
    },
    "membership": "No"
  },
  {
    "name": "Land of a Thousand Hills, Spring St",
    "address": "1140 Spring St NW Ste 140, Atlanta, GA 30309",
    "lat": 33.78556,
    "lng": -84.38944,
    "hours": {
      "mon": "7am-8pm",
      "tue": "7am-8pm",
      "wed": "7am-8pm",
      "thu": "7am-8pm",
      "fri": "7am-8pm",
      "sat": "7am-8pm",
      "sun": "7am-8pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": null,
    "lighting": null,
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": null,
    "seating": null,
    "layout": null,
    "caffeineFree": null,
    "boba": "No",
    "food": null,
    "price": "$6 to $7",
    "parking": null,
    "bike": null,
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 34,
      "beltline": 65
    },
    "membership": "No"
  },
  {
    "name": "Little Tart Bakeshop, Grant Park",
    "address": "437 Memorial Dr SE, Atlanta, GA 30312",
    "lat": 33.74623,
    "lng": -84.37282,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-9pm",
      "fri": "7am-9pm",
      "sat": "8am-3pm, 5pm-9pm",
      "sun": "8am-3pm, 5pm-9pm"
    },
    "neighborhood": "Grant Park",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Lots of natural light",
    "plants": "Some plants",
    "wifi": "No wifi",
    "outlets": "None",
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Meals"
    ],
    "price": "$6 to $7",
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 25,
      "beltline": 49
    },
    "membership": "No"
  },
  {
    "name": "Little Tart Bakeshop, Summerhill",
    "address": "68 Georgia Ave SE, Atlanta, GA 30312",
    "lat": 33.73695,
    "lng": -84.38568,
    "hours": {
      "mon": "7am-4pm",
      "tue": "7am-4pm",
      "wed": "7am-4pm",
      "thu": "7am-4pm",
      "fri": "7am-4pm",
      "sat": "8am-4pm",
      "sun": "8am-4pm"
    },
    "neighborhood": "Summerhill",
    "status": "Sam's favorite",
    "vibes": "Cozy",
    "lighting": "Lots of natural light",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "None",
    "busy": "Often crowded",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": "$6 to $7",
    "parking": "Medium",
    "bike": "On streets",
    "notes": "Best bakery in town!! The best spot is the window table.",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 19,
      "beltline": 31
    },
    "membership": "No"
  },
  {
    "name": "Momonoki",
    "address": "95 8th St NW #100, Atlanta, GA 30309",
    "lat": 33.77976,
    "lng": -84.39026,
    "hours": {
      "mon": "9am-9pm",
      "tue": "9am-9pm",
      "wed": "9am-9pm",
      "thu": "9am-9pm",
      "fri": "9am-10pm",
      "sat": "9am-10pm",
      "sun": "9am-9pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Often crowded",
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "Meals"
    ],
    "price": null,
    "parking": "Difficult",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 31,
      "beltline": 64
    },
    "membership": "No"
  },
  {
    "name": "Oakview Coffee",
    "address": "707 East Lake Dr B, Decatur, GA 30030",
    "lat": 33.75915,
    "lng": -84.30329,
    "hours": {
      "mon": "6:30am-7pm",
      "tue": "6:30am-7pm",
      "wed": "6:30am-7pm",
      "thu": "6:30am-7pm",
      "fri": "6:30am-7pm",
      "sat": "7:30am-7pm",
      "sun": "7:30am-7pm"
    },
    "neighborhood": "Oakhurst",
    "status": "Sam's favorite",
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": null,
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Nooks",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites"
    ],
    "price": "Under $6",
    "parking": "Easy",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 16,
      "bike": 51,
      "beltline": 59
    },
    "membership": "No"
  },
  {
    "name": "Opo Coffee",
    "address": "314 E Howard Ave, Decatur, GA 30030",
    "lat": 33.77191,
    "lng": -84.29212,
    "hours": {
      "mon": "6:30am-8pm",
      "tue": "6:30am-8pm",
      "wed": "6:30am-8pm",
      "thu": "6:30am-8pm",
      "fri": "6:30am-8pm",
      "sat": "6:30am-8pm",
      "sun": "6:30am-8pm"
    },
    "neighborhood": "Decatur",
    "status": "Sam's favorite",
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": null,
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": null,
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": "$6 to $7",
    "parking": "Difficult",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 19,
      "bike": 57,
      "beltline": 73
    },
    "membership": "No"
  },
  {
    "name": "Parkgrounds",
    "address": "142 Flat Shoals Ave SE, Atlanta, GA 30316",
    "lat": 33.7501,
    "lng": -84.35461,
    "hours": {
      "mon": "8am-9pm",
      "tue": "8am-9pm",
      "wed": "8am-9pm",
      "thu": "8am-9pm",
      "fri": "8am-9pm",
      "sat": "8am-9pm",
      "sun": "8am-9pm"
    },
    "neighborhood": "Reynoldstown",
    "status": null,
    "vibes": "Basic",
    "lighting": "Dark",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Abundant",
    "busy": null,
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": null,
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Small bites"
    ],
    "price": null,
    "parking": "Easy",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 32,
      "beltline": 40
    },
    "membership": "No"
  },
  {
    "name": "PERC Coffee, East Lake",
    "address": "2380 Hosea L Williams Dr NE, Atlanta, GA 30317",
    "lat": 33.75129,
    "lng": -84.30937,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "7am-6pm",
      "sun": "7am-6pm"
    },
    "neighborhood": "East Lake",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Lots of natural light",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery",
      "Hot breakfast bites"
    ],
    "price": "$6 to $7",
    "parking": "Easy",
    "bike": "Not realistic",
    "notes": "Really good latte flavors",
    "photo": null,
    "minutes": {
      "drive": 14,
      "bike": 49,
      "beltline": 57
    },
    "membership": "No"
  },
  {
    "name": "PERC Coffee, Grant Park",
    "address": "519 Memorial Dr SE, Atlanta, GA 30312",
    "lat": 33.74651,
    "lng": -84.371,
    "hours": {
      "mon": "7am-6pm",
      "tue": "7am-6pm",
      "wed": "7am-6pm",
      "thu": "7am-6pm",
      "fri": "7am-6pm",
      "sat": "7am-6pm",
      "sun": "7am-6pm"
    },
    "neighborhood": "Grant Park",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": "$6 to $7",
    "parking": "Easy",
    "bike": "Not realistic",
    "notes": "Really good latte flavors. Delicious biscuits next door.",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 27,
      "beltline": 48
    },
    "membership": "No"
  },
  {
    "name": "Portrait Coffee",
    "address": "1065 Ralph David Abernathy Blvd SW, Atlanta, GA 30310",
    "lat": 33.73851,
    "lng": -84.42264,
    "hours": {
      "mon": "7am-4pm",
      "tue": "7am-4pm",
      "wed": "7am-4pm",
      "thu": "7am-4pm",
      "fri": "7am-4pm",
      "sat": "8am-4pm",
      "sun": "8am-4pm"
    },
    "neighborhood": "West End",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": "Normal",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": null,
    "price": "$6 to $7",
    "parking": "Easy",
    "bike": "On streets",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 4,
      "bike": 7,
      "beltline": null
    },
    "membership": "No"
  },
  {
    "name": "Queen Tea, Midtown",
    "address": "770 Juniper St NE, Atlanta, GA 30308",
    "lat": 33.77586,
    "lng": -84.3831,
    "hours": {
      "mon": "10am-11:30pm",
      "tue": "10am-11:30pm",
      "wed": "10am-11:30pm",
      "thu": "10am-11:30pm",
      "fri": "10am-11:30pm",
      "sat": "10am-11:30pm",
      "sun": "10am-11:30pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": "Modern",
    "lighting": "Regular",
    "plants": "No plants",
    "wifi": "Has wifi",
    "outlets": "Limited",
    "busy": "Always a spot",
    "seating": [
      "Tables"
    ],
    "layout": "Normal",
    "caffeineFree": "Only non-coffee",
    "boba": "Yes",
    "food": [
      "Meals"
    ],
    "price": "$6 to $7",
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 12,
      "bike": 33,
      "beltline": 61
    },
    "membership": "No"
  },
  {
    "name": "Refuge Coffee Co., Midtown",
    "address": "1280 Peachtree St NE Ste 100-A, Atlanta, GA 30309",
    "lat": 33.7896,
    "lng": -84.38483,
    "hours": {
      "mon": null,
      "tue": "8am-4pm",
      "wed": "8am-4pm",
      "thu": "8am-4pm",
      "fri": "8am-4pm",
      "sat": "9am-5pm",
      "sun": "9am-5pm"
    },
    "neighborhood": "Midtown",
    "status": null,
    "vibes": "Basic",
    "lighting": "Regular",
    "plants": null,
    "wifi": null,
    "outlets": null,
    "busy": "Normal",
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Normal",
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": null,
    "price": null,
    "parking": "Medium",
    "bike": "Not realistic",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 37,
      "beltline": 65
    },
    "membership": "No"
  },
  {
    "name": "Saint Nobody's Coffee & Vinyl",
    "address": "777 Memorial Dr SE, Atlanta, GA 30316",
    "lat": 33.74602,
    "lng": -84.36058,
    "hours": {
      "mon": "8am-8pm",
      "tue": "8am-8pm",
      "wed": "8am-8pm",
      "thu": "8am-8pm",
      "fri": "8am-8pm",
      "sat": "8am-8pm",
      "sun": "8am-8pm"
    },
    "neighborhood": "Reynoldstown",
    "status": null,
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": "Some plants",
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": null,
    "seating": null,
    "layout": null,
    "caffeineFree": "Only non-coffee",
    "boba": "No",
    "food": null,
    "price": "$6 to $7",
    "parking": "Difficult",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 11,
      "bike": 29,
      "beltline": 39
    },
    "membership": "No"
  },
  {
    "name": "Stereo",
    "address": "900 DeKalb Ave NE Ste F, Atlanta, GA 30307",
    "lat": 33.75486,
    "lng": -84.35802,
    "hours": {
      "mon": "8am-3pm",
      "tue": "8am-3pm",
      "wed": "8am-3pm, 6pm-12:30am",
      "thu": "8am-3pm, 6pm-12:30am",
      "fri": "8am-3pm, 6pm-12:30am",
      "sat": "8am-3pm, 6pm-12:30am",
      "sun": "8am-3pm, 6pm-12:30am"
    },
    "neighborhood": "Inman Park",
    "status": "Sam's favorite",
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Bar counter"
    ],
    "layout": "Normal",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "Bakery"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 14,
      "bike": 31,
      "beltline": 44
    },
    "membership": "No"
  },
  {
    "name": "Switchyards, Adair Park",
    "address": "711 Catherine St SW, Atlanta, GA 30310",
    "lat": 33.72604,
    "lng": -84.41079,
    "hours": {
      "mon": "12am-12am",
      "tue": "12am-12am",
      "wed": "12am-12am",
      "thu": "12am-12am",
      "fri": "12am-12am",
      "sat": "12am-12am",
      "sun": "12am-12am"
    },
    "neighborhood": "Adair Park",
    "status": null,
    "vibes": "Artsy",
    "lighting": "Regular",
    "plants": "Lots of plants",
    "wifi": "Has wifi",
    "outlets": "Abundant",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Couches"
    ],
    "layout": "Nooks",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "None"
    ],
    "price": "Under $6",
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 9,
      "bike": 13,
      "beltline": null
    },
    "membership": "Yes"
  },
  {
    "name": "Switchyards, Cabbagetown",
    "address": "670 Memorial Dr SE, Atlanta, GA 30312",
    "lat": 33.74704,
    "lng": -84.36536,
    "hours": {
      "mon": "12am-12am",
      "tue": "12am-12am",
      "wed": "12am-12am",
      "thu": "12am-12am",
      "fri": "12am-12am",
      "sat": "12am-12am",
      "sun": "12am-12am"
    },
    "neighborhood": "Cabbagetown",
    "status": null,
    "vibes": "Artsy",
    "lighting": null,
    "plants": "Lots of plants",
    "wifi": "Has wifi",
    "outlets": "Abundant",
    "busy": "Normal",
    "seating": [
      "Tables",
      "Couches"
    ],
    "layout": "Nooks",
    "caffeineFree": null,
    "boba": "No",
    "food": [
      "None"
    ],
    "price": "Under $6",
    "parking": null,
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 10,
      "bike": 27,
      "beltline": 45
    },
    "membership": "Yes"
  },
  {
    "name": "The Daily Cafe, Inman Park",
    "address": "100 Hurt St NE, Atlanta, GA 30307",
    "lat": 33.75695,
    "lng": -84.35398,
    "hours": {
      "mon": "7am-3pm",
      "tue": "7am-3pm",
      "wed": "7am-3pm",
      "thu": "7am-3pm",
      "fri": "7am-3pm",
      "sat": "7am-3pm",
      "sun": "7am-3pm"
    },
    "neighborhood": "Inman Park",
    "status": null,
    "vibes": "Cozy",
    "lighting": "Regular",
    "plants": null,
    "wifi": "No wifi",
    "outlets": "Some",
    "busy": null,
    "seating": [
      "Outdoor"
    ],
    "layout": null,
    "caffeineFree": "Decaf available",
    "boba": "No",
    "food": [
      "Meals"
    ],
    "price": null,
    "parking": "Medium",
    "bike": "On Beltline",
    "notes": "NO WIFI, can use laptops at bar height counters.",
    "photo": null,
    "minutes": {
      "drive": 13,
      "bike": 32,
      "beltline": 45
    },
    "membership": "No"
  },
  {
    "name": "Wild Heaven / Notable Roasting",
    "address": "1010 White St SW, Atlanta, GA 30310",
    "lat": 33.73008,
    "lng": -84.41913,
    "hours": {
      "mon": null,
      "tue": null,
      "wed": null,
      "thu": "9am-3pm",
      "fri": "9am-3pm",
      "sat": "9am-4pm",
      "sun": "9am-4pm"
    },
    "neighborhood": "West End",
    "status": "Sam's favorite",
    "vibes": "Basic",
    "lighting": "Lots of natural light",
    "plants": null,
    "wifi": "Has wifi",
    "outlets": "Some",
    "busy": "Always a spot",
    "seating": [
      "Tables",
      "Bar counter",
      "Outdoor"
    ],
    "layout": "Open concept",
    "caffeineFree": "Only non-coffee",
    "boba": "No",
    "food": [
      "Meals"
    ],
    "price": null,
    "parking": "Easy",
    "bike": "On Beltline",
    "notes": "",
    "photo": null,
    "minutes": {
      "drive": 6,
      "bike": 10,
      "beltline": null
    },
    "membership": "No"
  }
];
