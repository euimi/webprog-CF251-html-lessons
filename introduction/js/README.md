# Yumi's Personal Website

A pink lace / plaid personal profile site built with plain HTML, CSS and JavaScript.
Pages: home, about, skills, goals, journey, hobbies (games, movies, music, collecting, cooking), gallery, guestbook, resources.

## Run locally
Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Project structure
```
.
├── *.html                  # pages (index.html is the home page)
├── css/                    # main.css + per-page / mobile stylesheets
├── js/                     # main.js, theme toggle, cursor effects, page scripts
├── assets/
│   ├── images/             # backgrounds, borders, icons, profile photo
│   ├── media/              # albums, collection, gallery, games images
│   ├── cursors/            # Sparkling Snoopy cursor set (see CREDITS.txt)
│   └── fonts/
└── backend/
    └── guestbook-apps-script.gs   # Google Apps Script that powers the guestbook
```

## Guestbook setup
1. Create a Google Sheet with the header row: `date | name | website | message | approved | reply`
2. Open **Extensions > Apps Script**, paste `backend/guestbook-apps-script.gs`, then **Deploy > New deployment > Web app** (Execute as: Me, Access: Anyone).
3. Paste the `/exec` URL into `const API` in `js/guestbook.js`.

## Credits
- Cursors: "Sparkling Snoopy" by Loky (CC Non-Commercial) — see `assets/cursors/CREDITS.txt`. Snoopy and Peanuts are property of Peanuts Worldwide LLC.
