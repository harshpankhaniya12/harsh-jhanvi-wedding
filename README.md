# Harsh ❤ Jhanvi — Wedding Invitation Website

A static, bilingual (ગુજરાતી / English) wedding invitation with personalised guest links.
No server, database or build step is needed: it is plain HTML/CSS/JS that any static host can serve.

| Page | What it is |
|---|---|
| `index.html` | The invitation guests see. Personalised when opened with `?g=…` |
| `admin.html` | Guest link generator: upload Excel/CSV → links → download Excel |

All wedding details come from the printed card (`assets/harsh-weds-jhanvi-card.pdf`).

---

## 1. Preview on your computer

```powershell
powershell -ExecutionPolicy Bypass -File preview-server.ps1
```
Open http://localhost:8080/ (invitation) and http://localhost:8080/admin.html (guest links).
Fonts, maps and the Excel reader load from the internet, so stay online.

## 2. Publish it (free options)

**Netlify (easiest, no account setup beyond sign-in):**
1. Go to https://app.netlify.com/drop
2. Drag the whole `harsh-jhanvi-wedding` folder onto the page.
3. You get an address like `https://harsh-jhanvi.netlify.app/`. You can rename it under *Site settings → Change site name*, or connect your own domain.

**Vercel / GitHub Pages / Cloudflare Pages** work the same way: upload the folder as a static site. There is no build command, and the output folder is the root.

## 3. Create guest links

1. Open `https://YOUR-SITE/admin.html`.
2. **Step 1:** enter your public site address (e.g. `https://harsh-jhanvi.netlify.app/`) and press **Save**.
3. **Step 2:** upload your guest Excel (`.xlsx`) or CSV. Columns:

   | Guest Name | Mobile Number | Relation | Language | Invitation Type (optional) |
   |---|---|---|---|---|
   | Rajesh Patel | 9876543210 | Mama | Gujarati | Family |

   - *Language:* Gujarati / English (blank = Gujarati)
   - *Invitation Type:* Individual (આપશ્રી) / Couple (આપ બંને) / Family (સહકુટુંબ), the same three boxes as on the printed card. If blank: Friend / Colleague → Individual, everyone else → Family.
4. **Step 3:** review and fix any rows marked *Needs attention* (missing name, duplicate, invalid mobile), then press **Download Excel**.

The downloaded Excel has, for each guest: name, mobile, relation, language, invitation type, a **clickable personalised link**, a **clickable WhatsApp send link** (opens WhatsApp to that guest with a ready-made message in their language), and a status. Any extra columns in your file are kept at the end.

How the links work:
- The link carries only the guest's **name, invitation type and language**, never the mobile number.
- The same guest always gets the same link, so re-uploading the list doesn't create new or duplicate links. Two different guests with the same name still get different links.
- Changing the site address, a guest's language or their invitation type changes that guest's link. Press **Regenerate links** after changing the address, then download again.
- If someone edits a link by hand, it opens the general (non-personalised) invitation.
- The Excel is processed inside your browser only; nothing is uploaded.

## 4. Replace the 5 pre-wedding photos, add videos and music

The site uses only **5 pre-wedding photos**. The current ones are **temporary placeholders from Unsplash** (stock couples, not you).
The functions don't use photos: each one has an illustrated emblem and outfit cards in its own colours.

1. Put your 5 photos in `media/photos` (portrait/vertical photos look best).
2. In `js/media.js`, replace each `U("…")` in the `photos` list with your path, e.g. `"media/photos/prewedding-1.jpg"`.

| Photo | Where it shows |
|---|---|
| 1 | Hero arch (slideshow) and the pre-wedding strip |
| 2 | Hero arch (slideshow), beside the invitation letter, and the strip |
| 3 | The strip and inside the big "04 · 03 · 27" date |
| 4 | The strip |
| 5 | The strip and behind the final "See you there" screen |

Optional: `videos` (MP4 or YouTube links; a Videos section appears only when you add one) and `music` (an MP3).
The small "Temporary placeholder photos" note in the footer disappears once no Unsplash links remain.
Keep photos ~1600–2000 px on the long side and under ~400 KB (JPG/WebP, ~80% quality) so the site stays fast on mobile.

## 5. Edit text, details and dress codes

Everything (events, venues, family names, both languages, greetings) lives in `js/content.js`.
- **Dress codes are suggestions, not decided yet.** Each function's colours and outfit ideas for men, women and kids are in `WEDDING.dress` (keyed by function id: `sanji`, `dandiya`, `mandap`, `mameru`, `bhojan`, `jaan`, `hastmelap`). `palette` is a list of `["#hex", "Gujarati colour name", "English colour name"]`. Edit freely, or delete a function's entry to hide its dress-code panel.
- The one-line mood under each function name is in `WEDDING.moods`.
- To pin an exact map location, open the venue in Google Maps, choose **Share → Copy link**, and paste it into that venue's `mapUrl`.

## 6. RSVP

Guests choose *Yes / With family / No*, number of attendees and a wish. Pressing **Send on WhatsApp** opens WhatsApp with the reply addressed to 98980 08525 (`hosts.rsvpWhatsApp` in `content.js`).

## 7. Later: connecting the database

The site is ready for a database phase. With your connection string, a small API can be added for:
- storing RSVPs (`API_BASE` in `js/app.js` already posts RSVPs to it when set),
- visit tracking per guest link,
- random, revocable invitation tokens instead of name-carrying links,
- a password-protected admin dashboard.

**Don't put the database connection string into any file in this folder.** Every file here is public once hosted. It belongs only in the server/API's secret settings.

## Folder map

```
index.html, admin.html
css/style.css, css/admin.css
js/content.js        ← all wedding text (GU + EN)
js/media.js          ← photo / video / music list
js/app.js            ← invitation behaviour
js/invite-codec.js   ← personalised link format
js/admin.js          ← Excel import / export
media/photos|videos|music
assets/favicon.svg, assets/harsh-weds-jhanvi-card.pdf
preview-server.ps1   ← local preview
```
