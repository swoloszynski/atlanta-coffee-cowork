// The fields every shop can have. The map page and the admin page both use this file.

// Each field gets its own filter, details row and admin input.
// - group: the filter heading it goes under. The headings are in index.html.
// - options: the allowed values. Leave it out for free text.
// - beans: how good each option is, from 0 to 3, in the same order as the options.
//   Leave it out where no option is better than another.
//   A shop with several values gets the beans of its best one.
// - multiple: a shop can have several values.
// - default: the value a new shop starts with.
// - blank: what to call it when a shop has no value. The default is "Unknown".
const FIELDS = [
  { key: "status", label: "Status", options: ["Sam's favorite", "To visit - not vetted"], blank: "Neither" },

  { key: "neighborhood", group: "Getting there", label: "Neighborhood" },
  { key: "parking", group: "Getting there", label: "Parking", options: ["Difficult", "Medium", "Easy"], beans: [1, 2, 3] },
  { key: "bike", group: "Getting there", label: "Bikeable from Westview", options: ["On Beltline", "On streets", "Not realistic"], beans: [3, 2, 0] },

  { key: "membership", group: "Working environment", label: "Membership required", options: ["Yes", "No"], default: "No" },
  { key: "wifi", group: "Working environment", label: "Wifi", options: ["No wifi", "Time-restricted wifi", "Has wifi"], beans: [0, 2, 3] },
  { key: "outlets", group: "Working environment", label: "Outlets", options: ["None", "Limited", "Some", "Abundant"], beans: [0, 1, 2, 3] },
  { key: "busy", group: "Working environment", label: "How busy", options: ["Often crowded", "Normal", "Always a spot"], beans: [1, 2, 3] },
  { key: "seating", group: "Working environment", label: "Seating", options: ["Tables", "Couches", "Bar counter", "Outdoor"], beans: [3, 1, 2, 3], multiple: true },
  { key: "layout", group: "Working environment", label: "Layout", options: ["Nooks", "Normal", "Open concept"], beans: [3, 2, 1] },

  { key: "vibes", group: "Atmosphere", label: "Vibes", options: ["Basic", "Cozy", "Artsy", "Modern", "Franchise", "Sterile"], beans: [2, 3, 3, 2, 1, 1] },
  { key: "lighting", group: "Atmosphere", label: "Lighting", options: ["Dark", "Regular", "Lots of natural light"], beans: [1, 2, 3] },
  { key: "plants", group: "Atmosphere", label: "Plant game", options: ["No plants", "Some plants", "Lots of plants"], beans: [0, 2, 3] },

  { key: "food", group: "Food & drinks", label: "Food", options: ["None", "Small bites", "Bakery", "Hot breakfast bites", "Meals"], multiple: true },
  { key: "price", group: "Food & drinks", label: "Flavored latte price", options: ["Under $6", "$6 to $7", "Over $7"], beans: [3, 2, 1] },
  { key: "caffeineFree", group: "Food & drinks", label: "Caffeine-free drinks", options: ["None", "Only non-coffee", "Decaf available", "Good decaf options"], beans: [0, 1, 2, 3] },
  { key: "boba", group: "Food & drinks", label: "Boba", options: ["Yes", "No"], default: "No" },
];

const blankLabel = (field) => field.blank ?? "Unknown";

// A field's value as a list, whether the shop has none, one or several.
const valuesOf = (shop, key) => [shop[key] ?? []].flat();

// Reads hours like "7am-6pm" or "8am-3pm, 6pm-12:30am" into [[8, 15], [18, 24.5]].
// Times after midnight count on from 24. Throws an error if the text doesn't make sense.
function parseHours(text) {
  if (text === null) return [];
  return text.split(",").map((range) => {
    const match = range.trim().match(/^(\d+)(?::(\d\d))?(am|pm)-(\d+)(?::(\d\d))?(am|pm)$/);
    if (!match) throw new Error(`Can't read the hours "${text}". Write them like 7am-6pm.`);
    const toNumber = (hour, minutes, half) =>
      (Number(hour) % 12) + (half === "pm" ? 12 : 0) + Number(minutes ?? 0) / 60;
    const open = toNumber(...match.slice(1, 4));
    const close = toNumber(...match.slice(4, 7));
    return [open, close <= open ? close + 24 : close];
  });
}
