// Edits a copy of the shops and lists in the browser, then exports them as a new shops.js and lists.js.
// Nothing here changes the live site. To publish, replace those files in the repo with the downloads.

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DRAFT_KEY = "coffee-map-draft";

const form = document.getElementById("form");
const list = document.getElementById("list");
const message = document.getElementById("message");

// --- The draft, saved in this browser so a refresh doesn't lose work ---

const published = JSON.stringify(SHOPS);
const publishedLists = JSON.stringify(LISTS);
const saved = JSON.parse(localStorage.getItem(DRAFT_KEY)); // { startedFrom, shops, listsStartedFrom, lists } or null
let shops = saved?.shops ?? JSON.parse(published);
let startedFrom = saved?.startedFrom ?? published;
let lists = saved?.lists ?? JSON.parse(publishedLists);
let listsStartedFrom = saved?.listsStartedFrom ?? publishedLists;
let selected = shops[0];
let selectedList = lists[0];
let editing = "shops"; // Or "lists".

const shopsChanged = () => JSON.stringify(shops) !== published;
const listsChanged = () => JSON.stringify(lists) !== publishedLists;

function saveDraft() {
  if (!shopsChanged()) startedFrom = published;
  if (!listsChanged()) listsStartedFrom = publishedLists;
  if (shopsChanged() || listsChanged()) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ startedFrom, shops, listsStartedFrom, lists }));
  } else {
    localStorage.removeItem(DRAFT_KEY);
  }
  showMessage();
}

function showMessage() {
  const changed = [shopsChanged() && "shops.js", listsChanged() && "lists.js"].filter(Boolean);
  const stale = [
    shopsChanged() && startedFrom !== published && "shops.js",
    listsChanged() && listsStartedFrom !== publishedLists && "lists.js",
  ].filter(Boolean);
  if (stale.length) {
    message.textContent = `Careful: ${stale.join(" and ")} changed since you started this draft. Downloading would undo those changes.`;
  } else if (changed.length) {
    message.textContent = `You have changes to ${changed.join(" and ")} that aren't published. They're saved in this browser.`;
  } else {
    message.textContent = "No changes yet.";
  }
  document.getElementById("download").hidden = !shopsChanged();
  document.getElementById("download-lists").hidden = !listsChanged();
}

// --- Shop list ---

// How much of a shop is filled in, from 0 to 100. Status doesn't count, since most shops won't have one.
function percentComplete(shop) {
  const checks = [
    ...FIELDS.filter(({ key }) => key !== "status").map(({ key }) => valuesOf(shop, key).length > 0),
    DAYS.some((day) => shop.hours[day]),
    Boolean(shop.notes),
    Boolean(shop.photo),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function renderList() {
  if (editing === "lists") return renderLists();
  const items = [...shops]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((shop) => {
      const percent = percentComplete(shop);
      const button = document.createElement("button");
      const details = document.createElement("span");
      const bar = document.createElement("progress");
      bar.max = 100;
      bar.value = percent;
      button.textContent = shop.name || "(no name)";
      button.className = shop === selected ? "selected" : "";
      details.textContent = [`${percent}% complete`, shop.status].filter(Boolean).join(", ");
      button.append(details, bar);
      if (shop.photo) button.prepend(photoImage(shop.photo));
      button.onclick = () => {
        select(shop);
        form.scrollIntoView();
      };
      const item = document.createElement("li");
      item.append(button);
      return item;
    });
  list.replaceChildren(...items);
}

function photoImage(fileName) {
  const image = document.createElement("img");
  image.src = `../photos/${encodeURIComponent(fileName)}`;
  image.alt = "";
  return image;
}

function select(shop) {
  selected = shop;
  renderList();
  renderForm();
}

// --- Lists ---

function renderLists() {
  const items = lists.map((entry) => {
    const button = document.createElement("button");
    const details = document.createElement("span");
    button.textContent = entry.title || "(no title)";
    button.className = entry === selectedList ? "selected" : "";
    details.textContent = `${entry.shops.length} ${entry.shops.length === 1 ? "shop" : "shops"}${entry.shops.length ? "" : ", hidden on the map"}`;
    button.append(details);
    button.onclick = () => {
      selectList(entry);
      form.scrollIntoView();
    };
    const item = document.createElement("li");
    item.append(button);
    return item;
  });
  list.replaceChildren(...items);
}

function selectList(entry) {
  selectedList = entry;
  renderList();
  renderListForm();
}

// Re-renders after a change that adds, removes or moves a row.
function listChanged() {
  saveDraft();
  selectList(selectedList);
}

function renderListForm() {
  form.replaceChildren();
  if (!selectedList) return;
  const entry = selectedList;

  const about = addGroup("List");
  addInput(about, "Title", textInput(entry.title), (input) => { entry.title = input.value.trim(); });
  const description = document.createElement("textarea");
  description.value = entry.description;
  description.rows = 2;
  description.placeholder = "One line about the list (optional)";
  description.classList.add("optional");
  addInput(about, "Description", description, (input) => { entry.description = input.value.trim(); });

  const order = addGroup("Shops, in order");
  order.classList.add("list-shops");
  if (!entry.shops.length) order.insertAdjacentHTML("beforeend", "<p>No shops yet. Lists without shops are hidden on the map.</p>");
  entry.shops.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "list-row";
    const name = document.createElement("strong");
    name.textContent = `${index + 1}. ${item.name}`;
    const note = textInput(item.note);
    note.placeholder = "Why it's on the list (optional)";
    note.classList.add("optional");
    note.setAttribute("aria-label", `Note for ${item.name}`);
    note.addEventListener("input", () => {
      item.note = note.value.trim();
      saveDraft();
    });
    const move = (label, text, offset) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.setAttribute("aria-label", `${label} ${item.name}`);
      button.disabled = !entry.shops[index + offset];
      button.onclick = () => {
        entry.shops.splice(index, 1);
        entry.shops.splice(index + offset, 0, item);
        listChanged();
      };
      return button;
    };
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", `Remove ${item.name} from this list`);
    remove.onclick = () => {
      entry.shops.splice(index, 1);
      listChanged();
    };
    row.append(name, note, move("Move up", "↑", -1), move("Move down", "↓", 1), remove);
    order.append(row);
  });

  const picker = document.createElement("select");
  picker.add(new Option("Add a shop to this list…", ""));
  const listed = new Set(entry.shops.map(({ name }) => name));
  for (const shop of [...shops].sort((a, b) => a.name.localeCompare(b.name))) {
    if (shop.name && !listed.has(shop.name)) picker.add(new Option(shop.name));
  }
  picker.onchange = () => {
    entry.shops.push({ name: picker.value, note: "" });
    listChanged();
  };
  order.append(picker);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Delete this list";
  remove.onclick = () => {
    if (!confirm(`Delete the list ${entry.title || "with no title"}?`)) return;
    lists = lists.filter((other) => other !== entry);
    saveDraft();
    selectList(lists[0]);
  };
  form.append(remove);
}

// Lists name their shops, so a renamed or deleted shop changes them too.
function renameInLists(oldName, newName) {
  if (shops.filter(({ name }) => name === oldName).length > 1) return; // Another shop has that name too.
  for (const entry of lists) {
    for (const item of entry.shops) if (item.name === oldName) item.name = newName;
  }
}
function removeFromLists(name) {
  for (const entry of lists) entry.shops = entry.shops.filter((item) => item.name !== name);
}

function showEditing(what) {
  editing = what;
  document.getElementById("show-shops").setAttribute("aria-pressed", what === "shops");
  document.getElementById("show-lists").setAttribute("aria-pressed", what === "lists");
  document.getElementById("add").textContent = what === "shops" ? "Add a shop" : "Add a list";
  if (what === "shops") select(selected);
  else selectList(selectedList);
}
document.getElementById("show-shops").onclick = () => showEditing("shops");
document.getElementById("show-lists").onclick = () => showEditing("lists");

// --- Edit form ---

// Adds a labelled input. onChange gets the input whenever its value changes.
function addInput(parent, label, input, onChange, hint = "") {
  const wrapper = document.createElement("label");
  wrapper.append(label, input);
  if (hint) {
    const small = document.createElement("small");
    small.textContent = hint;
    wrapper.append(small);
  }
  input.addEventListener("input", () => {
    onChange(input);
    saveDraft();
    renderList();
  });
  parent.append(wrapper);
}

function textInput(value) {
  const input = document.createElement("input");
  input.value = value ?? "";
  input.placeholder = " "; // Lets admin.css spot empty inputs.
  return input;
}

function addGroup(title) {
  const group = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = title;
  group.append(legend);
  form.append(group);
  return group;
}

function renderForm() {
  form.replaceChildren();
  if (!selected) return;
  const shop = selected;

  const basics = addGroup("Basics");
  addInput(basics, "Name", textInput(shop.name), (input) => {
    renameInLists(shop.name, input.value.trim());
    shop.name = input.value.trim();
  });
  addInput(basics, "Address", textInput(shop.address), (input) => { shop.address = input.value.trim(); });
  addInput(basics, "Map pin", textInput(shop.lat === null ? "" : `${shop.lat}, ${shop.lng}`), (input) => {
    const numbers = input.value.split(",").map(Number);
    const valid = input.value.includes(",") && numbers.length === 2 && numbers.every(Number.isFinite);
    [shop.lat, shop.lng] = valid ? numbers : [null, null];
    delete shop.minutes; // The travel times were for the old spot.
  }, "In Google Maps, right-click the spot, click the coordinates to copy them, and paste here.");

  const preview = document.createElement("div");
  preview.className = "photo-preview";
  addInput(basics, "Photo", textInput(shop.photo), (input) => {
    shop.photo = input.value.trim() || null;
    showPhoto(preview, shop.photo);
  }, "The file name of an image in the photos folder, like perc.jpg.");
  showPhoto(preview, shop.photo);
  basics.append(preview);

  // One box per group, like the filters on the map. Fields without a group, like status, go under Basics.
  const groups = { "": basics };
  for (const field of FIELDS) {
    const { group = "" } = field;
    groups[group] ??= addGroup(group);
    addField(groups[group], shop, field);
  }

  const notes = document.createElement("textarea");
  notes.value = shop.notes;
  notes.rows = 4;
  notes.placeholder = " ";
  addInput(addGroup("Notes"), "Anything worth remembering", notes, (input) => { shop.notes = input.value; });

  const hours = addGroup("Hours");
  hours.classList.add("hours");
  hours.insertAdjacentHTML("beforeend",
    "<p>Write them like 7am-6pm, or 8am-3pm, 6pm-12:30am if they close in between. Leave blank if closed.</p>");
  for (const day of DAYS) {
    const input = textInput(shop.hours[day]);
    const check = () => input.setCustomValidity(hoursProblem(shop.hours[day]));
    addInput(hours, day, input, () => {
      shop.hours[day] = input.value.trim().toLowerCase().replace(/\s*[-–]\s*/g, "-").replace(/\s+(am|pm)/g, "$1") || null;
      check();
    });
    check();
  }

  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Delete this shop";
  remove.onclick = () => {
    if (!confirm(`Delete ${shop.name || "this shop"}?`)) return;
    shops = shops.filter((other) => other !== shop);
    removeFromLists(shop.name);
    saveDraft();
    select(shops[0]);
  };
  form.append(remove);
}

function showPhoto(preview, fileName) {
  if (!fileName) {
    preview.textContent = "No photo yet";
    return;
  }
  const image = photoImage(fileName);
  image.onerror = () => image.replaceWith(`Can't find photos/${fileName}`);
  preview.replaceChildren(image);
}

function addField(parent, shop, field) {
  const { key, label, options, multiple } = field;

  if (!options) {
    const input = textInput(shop[key]);
    addInput(parent, label, input, () => { shop[key] = input.value.trim() || null; });
    return;
  }

  if (multiple) {
    const group = document.createElement("div");
    group.className = "checkboxes";
    group.append(`${label} (none ticked means ${blankLabel(field).toLowerCase()})`);
    for (const option of options) {
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = valuesOf(shop, key).includes(option);
      addInput(group, option, input, () => {
        const others = valuesOf(shop, key).filter((value) => value !== option);
        const values = input.checked ? [...others, option] : others;
        shop[key] = values.length ? options.filter((value) => values.includes(value)) : null;
      });
    }
    parent.append(group);
    return;
  }

  const input = document.createElement("select");
  input.add(new Option(blankLabel(field), ""));
  if (!field.blank) input.options[0].className = "unknown"; // Tinted in admin.css when chosen.
  for (const option of options) input.add(new Option(option));
  input.value = shop[key] ?? "";
  addInput(parent, label, input, () => { shop[key] = input.value || null; });
}

function hoursProblem(text) {
  try {
    parseHours(text);
    return "";
  } catch (error) {
    return error.message;
  }
}

// --- Buttons ---

document.getElementById("add").onclick = () => {
  if (editing === "lists") {
    const entry = { title: "", description: "", shops: [] };
    lists.push(entry);
    saveDraft();
    selectList(entry);
    form.querySelector("input").focus();
    return;
  }
  const shop = { name: "", address: "", lat: null, lng: null, hours: {} };
  for (const day of DAYS) shop.hours[day] = null;
  shop.neighborhood = null;
  for (const field of FIELDS) shop[field.key] = field.default ?? null;
  shop.notes = "";
  shop.photo = null;
  shops.push(shop);
  saveDraft();
  select(shop);
  form.scrollIntoView();
  form.querySelector("input").focus();
};

document.getElementById("discard").onclick = () => {
  if (!confirm("Throw away all your changes?")) return;
  localStorage.removeItem(DRAFT_KEY);
  location.reload();
};

document.getElementById("download").onclick = () => {
  const problems = shops.flatMap((shop) => [
    !shop.name && "A shop has no name.",
    shop.lat === null && `${shop.name || "A shop"} needs a map pin.`,
    ...DAYS.map((day) => hoursProblem(shop.hours[day]) && `${shop.name}, ${day}: ${hoursProblem(shop.hours[day])}`),
  ]).filter(Boolean);
  if (problems.length) {
    alert(`Fix these first:\n\n${problems.join("\n")}`);
    return;
  }

  downloadFile("shops.js", exportText());
};

document.getElementById("download-lists").onclick = () => {
  const names = new Set(shops.map(({ name }) => name));
  const ids = lists.map(({ title }) => title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-"));
  const problems = lists.flatMap((entry, index) => [
    !entry.title && "A list has no title.",
    entry.title && ids.indexOf(ids[index]) !== index && `Two lists are called ${entry.title}.`,
    ...entry.shops.filter(({ name }) => !names.has(name)).map(({ name }) => `${entry.title}: there's no shop called ${name}.`),
  ]).filter(Boolean);
  if (problems.length) {
    alert(`Fix these first:\n\n${problems.join("\n")}`);
    return;
  }
  if (shopsChanged()) alert("Your lists use your shop changes too. Download shops.js as well, and publish both.");
  downloadFile("lists.js", listsExportText());
};

function downloadFile(name, text) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}

// The full contents of a new shops.js.
function exportText() {
  const sorted = [...shops].sort((a, b) => a.name.localeCompare(b.name));
  return "// The coffee shops. Edit them in /secret-admin-mode, which exports a new copy of this file.\n" +
    "// null means unknown, or closed that day for hours.\n" +
    `const SHOPS = ${JSON.stringify(sorted, null, 2)};\n`;
}

// The full contents of a new lists.js.
function listsExportText() {
  return "// Hand-picked lists of shops, shown as buttons above the shop list on the map.\n" +
    "// Edit them in /secret-admin-mode, which exports a new copy of this file.\n" +
    "// Shops are matched by their exact name in shops.js and shown in this order. Empty lists are hidden.\n" +
    `const LISTS = ${JSON.stringify(lists, null, 2)};\n`;
}

showMessage();
showEditing("shops");
