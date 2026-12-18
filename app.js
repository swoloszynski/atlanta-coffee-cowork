// Draws the map, filters and list. The data is in shops.js and the fields are in fields.js.

const filters = document.getElementById("filters");
const list = document.getElementById("list");
const count = document.getElementById("count");
const details = document.getElementById("details");
const closeButton = document.getElementById("close-details");

// Distances are measured from here, in a straight line.
const WESTVIEW = [33.73983, -84.44160];

const FAVORITE = "Sam's favorite";
const TO_VISIT = "To visit - not vetted";

// Makes text safe to put inside HTML.
function escapeHtml(text) {
  const element = document.createElement("div");
  element.textContent = text;
  return element.innerHTML.replaceAll('"', "&quot;");
}

// CSS class that marks favorites with a heart and labels places still to visit.
function statusClass(shop) {
  return { [FAVORITE]: "favorite", [TO_VISIT]: "to-visit" }[shop.status] ?? "";
}

// --- Map ---

const map = L.map("map");
map.zoomControl.setPosition("bottomleft"); // Easier to reach on phones.
map.attributionControl.setPrefix(false); // Keeps the credits to one line on phones.

// Stamen's watercolor tiles, hosted by the Cooper Hewitt museum. They have no street labels.
L.tileLayer("https://watercolormaps.collection.cooperhewitt.org/tile/watercolor/{z}/{x}/{y}.jpg", {
  maxZoom: 17,
  attribution: '<a href="https://watercolormaps.collection.cooperhewitt.org/">Stamen / Cooper Hewitt</a> (CC BY 4.0), ' +
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// The Beltline: a wide pale wash with a darker stroke down the middle, like a brush line.
// Its own pane sits under the pins and fades the line as one piece, so overlaps don't darken.
map.createPane("beltline").style.zIndex = 450;
for (const [className, weight] of [["beltline-wash", 14], ["beltline-line", 3]]) {
  L.polyline(BELTLINE, { pane: "beltline", className, weight, interactive: false, lineCap: "round", lineJoin: "round" }).addTo(map);
}

const markers = new Map(SHOPS.map((shop) => [shop, createMarker(shop)]));

function createMarker(shop) {
  const isFavorite = shop.status === FAVORITE;
  const image = { [FAVORITE]: "cup-favorite", [TO_VISIT]: "cup-to-visit" }[shop.status] ?? "cup";
  const icon = L.divIcon({
    className: `pin ${statusClass(shop)}`,
    html: `<img src="images/${image}.svg" alt="">`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });
  const restingZIndex = isFavorite ? 1000 : 0; // Favorites go in front.
  return L.marker([shop.lat, shop.lng], { icon, title: shop.name, alt: shop.name, zIndexOffset: restingZIndex, restingZIndex })
    .on("click", () => {
      openDetails(shop);
      map.panInside([shop.lat, shop.lng], { padding: [60, 60] }); // In case the pane covered the pin.
    })
    .bindTooltip(escapeHtml(shop.name), { permanent: true, direction: "bottom", className: "shop-label" });
}

// Pins are gray while their shop is closed.
function updateClosedPins() {
  for (const [shop, marker] of markers) marker.getElement()?.classList.toggle("closed-now", !isOpenNow(shop));
}
setInterval(updateClosedPins, 60_000); // Shops open and close while the page is up.

// Name labels only fit once you zoom in. Before that, hover or tap a pin to see its name.
map.on("zoomend", () => map.getContainer().classList.toggle("show-labels", map.getZoom() >= 15));

// --- Shop details ---

let selected = null; // The shop shown in the details pane, or null when it's closed.
let focusBefore = null; // Where to put the keyboard focus when the pane closes.

function openDetails(shop) {
  if (selected) highlightPin(selected, false);
  else focusBefore = document.activeElement;
  selected = shop;

  details.className = `window ${statusClass(shop)}`;
  document.getElementById("details-name").textContent = shop.name;
  const body = document.getElementById("details-body");
  body.innerHTML = summaryHtml(shop) + rowsHtml(shop);
  details.hidden = false;
  body.scrollTop = 0;
  closeButton.focus();

  map.invalidateSize({ pan: false }); // The pane takes space from the map.
  highlightPin(shop, true);
}

function closeDetails() {
  if (!selected) return;
  highlightPin(selected, false);
  selected = null;
  details.hidden = true;
  map.invalidateSize({ pan: false });
  focusBefore?.focus({ preventScroll: true });
}

closeButton.onclick = closeDetails;
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeDetails(); });

// The selected pin is bigger, in front, and always shows its name.
function highlightPin(shop, on) {
  const marker = markers.get(shop);
  marker.getElement()?.classList.toggle("selected", on);
  marker.getTooltip().getElement()?.classList.toggle("selected", on);
  marker.setZIndexOffset(on ? 2000 : marker.options.restingZIndex);
}

function summaryHtml(shop) {
  const hours = shop.hours[atlantaTime().day];
  const directions = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`${shop.name}, ${shop.address}`);
  return `
    ${shop.photo ? `<img class="photo" src="photos/${escapeHtml(shop.photo)}" alt="">` : ""}
    ${shop.status === TO_VISIT ? `<div>${TO_VISIT}</div>` : ""}
    <div class="soft">${escapeHtml(shop.address)}${shop.neighborhood ? ` (${escapeHtml(shop.neighborhood)})` : ""}</div>
    <a href="${directions}" target="_blank" rel="noopener">Open in Google Maps</a>
    <div><b class="${isOpenNow(shop) ? "open" : "closed"}">${isOpenNow(shop) ? "Open now" : "Closed now"}</b>
      ${hours === "12am-12am" ? "24 hours" : hours ? `Today ${hours}` : "Closed today"}</div>
    ${shop.notes ? `<p>${escapeHtml(shop.notes)}</p>` : ""}`;
}

// The distance, travel times and fields, under the same headings as the filters.
function rowsHtml(shop) {
  const { drive, bike, beltline } = shop.minutes ?? {};
  const rows = [
    { label: "Distance from Westview", value: `${milesFromWestview(shop).toFixed(1)} mi` },
    { label: "Driving time", value: drive ? `${drive} min` : "" },
    { label: "Biking time", value: bikingTime(bike, beltline) },
  ].map((row) => ({ group: "Getting there", ...row }));
  for (const field of FIELDS) {
    if (["status", "neighborhood"].includes(field.key)) continue; // These are at the top.
    const values = valuesOf(shop, field.key);
    rows.push({ group: field.group, label: field.label, value: values.join(", "), beans: beansHtml(field, values) });
  }
  const groups = [...new Set(rows.map(({ group }) => group))];
  return groups.map((name) => `<h3>${escapeHtml(name)}</h3><dl>${
    rows.filter(({ group }) => group === name).map(({ label, value, beans = "" }) =>
      `<dt>${label}</dt><dd>${escapeHtml(value) || '<span class="soft">Unknown</span>'}${beans}</dd>`).join("")
  }</dl>`).join("");
}

// "bike" is the quickest route. "beltline" stays mostly on the Beltline, and may be the same route.
function bikingTime(bike, beltline) {
  if (!bike) return "";
  if (!beltline) return `${bike} min`;
  return bike === beltline ? `${bike} min, mostly on the Beltline` : `${bike} min, or ${beltline} min mostly on the Beltline`;
}

// Three coffee beans, filled in to show how good a value is. See "beans" in fields.js.
function beansHtml({ options, beans }, values) {
  if (!beans || values.length === 0) return "";
  const score = Math.max(...values.map((value) => beans[options.indexOf(value)]));
  const images = [1, 2, 3].map((n) => `<img src="images/bean.svg" alt="" ${n > score ? 'class="empty"' : ""}>`);
  return `<span class="beans" role="img" aria-label="${score} out of 3" title="${score} out of 3">${images.join("")}</span>`;
}

// --- Distance and hours ---

const METERS_PER_MILE = 1609.34;
const milesFromWestview = (shop) => map.distance(WESTVIEW, [shop.lat, shop.lng]) / METERS_PER_MILE;

const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

// The current day and hour in Atlanta, wherever the visitor is.
function atlantaTime() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  return {
    day: DAYS[now.getDay()],
    yesterday: DAYS[(now.getDay() + 6) % 7],
    hour: now.getHours() + now.getMinutes() / 60,
  };
}

function isOpenNow({ hours }) {
  const { day, yesterday, hour } = atlantaTime();
  const within = (text, time) => parseHours(text).some(([open, close]) => time >= open && time < close);
  // The second check covers shops still open from last night, after midnight.
  return within(hours[day], hour) || within(hours[yesterday], hour + 24);
}

function closesAtOrAfter({ hours }, hour) {
  return parseHours(hours[atlantaTime().day]).some(([, close]) => close >= hour);
}

// --- Filters ---

// One collapsible list of checkboxes per field, under its group's heading.
// The headings and the search, hours and distance filters are in index.html.
for (const field of FIELDS) {
  const { key, group = "", label, options } = field;
  const choices = options ?? [...new Set(SHOPS.flatMap((shop) => valuesOf(shop, key)))].sort();
  const checkboxes = [blankLabel(field), ...choices]
    .map((choice) => `<label><input type="checkbox" name="${key}" value="${escapeHtml(choice)}"> ${escapeHtml(choice)}</label>`)
    .join("");
  filters.querySelector(`[data-group="${group}"]`).insertAdjacentHTML("beforeend",
    `<details><summary>${label}: <span id="chosen-${key}"></span></summary>${checkboxes}</details>`);
}

const tickedOptions = (key) =>
  [...filters.querySelectorAll(`input[name="${key}"]:checked`)].map((input) => input.value);

function matches(shop) {
  const { search, open, miles } = filters.elements;

  const text = `${shop.name} ${shop.notes}`.toLowerCase();
  if (!text.includes(search.value.trim().toLowerCase())) return false;
  if (open.value === "now" && !isOpenNow(shop)) return false;
  if (Number(open.value) && !closesAtOrAfter(shop, Number(open.value))) return false;
  if (miles.value && milesFromWestview(shop) > Number(miles.value)) return false;

  return FIELDS.every((field) => {
    const ticked = tickedOptions(field.key);
    if (ticked.length === 0) return true;

    const values = valuesOf(shop, field.key);
    if (values.length === 0) return ticked.includes(blankLabel(field));

    // Fields like seating need every ticked option. The rest need any one of them.
    const wanted = ticked.filter((option) => option !== blankLabel(field));
    if (wanted.length === 0) return false;
    const has = (option) => values.includes(option);
    return field.multiple ? wanted.every(has) : wanted.some(has);
  });
}

// --- Show the matching shops ---

function render() {
  for (const { key } of FIELDS) {
    document.getElementById(`chosen-${key}`).textContent = tickedOptions(key).join(", ") || "any";
  }

  const visible = SHOPS.filter(matches);
  count.textContent = visible.length
    ? `${visible.length} of ${SHOPS.length} shops`
    : 'No matches. Try ticking "Unknown" too.';
  if (selected && !visible.includes(selected)) closeDetails();
  list.replaceChildren(...visible.map(listItem));
  for (const [shop, marker] of markers) {
    if (visible.includes(shop)) marker.addTo(map);
    else marker.remove();
  }
  updateClosedPins();
}

function listItem(shop) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.className = statusClass(shop);
  button.innerHTML = `<strong>${escapeHtml(shop.name)}</strong>
    <span>${escapeHtml(shop.neighborhood ?? "Unknown area")}, ${milesFromWestview(shop).toFixed(1)} mi</span>`;
  button.onclick = () => {
    openDetails(shop); // First, because it changes the map's size.
    map.setView([shop.lat, shop.lng], 15);
  };
  item.append(button);
  return item;
}

filters.addEventListener("input", render);
filters.addEventListener("submit", (event) => event.preventDefault()); // Enter would reload the page.
filters.addEventListener("reset", () => setTimeout(render)); // Wait for the form to clear first.

render();

// Runs last: the list must be on the page before the map's size is final.
map.fitBounds(SHOPS.map((shop) => [shop.lat, shop.lng]), { padding: [50, 50], maxZoom: 15 });
updateClosedPins(); // The pins only exist once the map has a position.
