# Atlanta Coffee Cowork

A static map of Atlanta coffee shops, with personal notes and filters. No build step, no database.

- `shops.js`: the shops.
- `fields.js`: the fields you can fill in and filter by.
- `beltline.js`: the Beltline's trails, drawn on the map.
- `lists.js`: hand-picked lists of shops, like Sam's favorites.
- `app.js`: draws the map, filters and list.
- `index.html`, `style.css`: page structure and styling.
- `photos/`: shop photos.
- `images/`: the coffee-cup pins, the heart, the rating bean and the painted background.
- `secret-admin-mode/`: a form for editing the shops.

## Run it locally

Run `python3 -m http.server 8000` and open http://localhost:8000.

## Travel times

Each shop's `minutes` are estimates from Westview, without traffic, from OpenStreetMap's Valhalla routing service.
`bike` is the quickest route. `beltline` is a route mostly on the Beltline, where there is a sensible one. A shop without `minutes` shows "Unknown".

## Edit the shops and lists

1. Open `/secret-admin-mode` and make your changes. Switch between Shops and Lists at the top left.
2. Click "Download shops.js" or "Download lists.js". Each button shows only when that file has changes.
3. Replace the files in this repo with the downloads, then commit and push.
4. Once the site updates, click "Discard changes" so your next edits start from the published files.

Lists name their shops exactly, so renaming or deleting a shop in the admin page updates the lists too. Download both files after a rename.

For a place that never closes, write its hours as `12am-12am`.

The admin page can't change the live site, so it has no password. Anyone can open it, but their edits stay in their own browser.
