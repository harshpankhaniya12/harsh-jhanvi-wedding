# Niharika & Priyanshu: engagement invitation

Static Gujarati / English invitation with a personal link for every guest. No build step, server or database.

| Page | Use |
|---|---|
| `index.html` | The invitation. Opens with the guest's name when the link has `?g=…` |
| `admin.html` | Upload the guest Excel, get a personal link for each guest, download the Excel |

## Guest links
1. Open `admin.html` on the live site. The website address is already filled in.
2. Upload an Excel/CSV with `Guest Name`, `Mobile Number`, `Relation`, `Language` (Gujarati / English) and `Invitation Type` (Individual / Couple / Family). Only the name is required.
3. Press **Download Excel**, or send the invitations one by one with the WhatsApp button.

The Excel is read inside the browser and is never uploaded. A link holds the guest's name, invitation type and language, not the mobile number. Never commit a guest list to this repository.

## Editing
- All wording: `js/content.js`. To pin the exact venue, paste its Google Maps share link into `mapUrl`.
- If the date, time or place changes, also update `index.html` (link preview), `assets/engagement.ics`, `assets/card.jpg`, the calendar dates in `js/app.js` and the WhatsApp message in `js/admin.js`.
- If the site address changes, update `og:image` in `index.html`.

## Hosting
Served from the `engagement` folder of this repository at https://harshpankhaniya12.github.io/harsh-jhanvi-wedding/engagement/

## Artwork
`assets/art/` is cut from the family's printed cards. The toran, mandala and arch are drawn in code (`js/app.js`, `index.html`).
