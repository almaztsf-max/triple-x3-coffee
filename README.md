# Triple x3 Coffee ☕ — ትሪፕል x3 ቡና

**Triple Taste, Triple Love, Triple Buna** · ሶስት ጣዕም፣ ሶስት ፍቅር፣ ሶስት ቡና

**Live site:** https://almaztsf-max.github.io/triple-x3-coffee/

![Triple x3 website](screenshot.png)

Website for Triple x3, a coffee shop in Addis Ababa, Ethiopia. Plain HTML, CSS and JavaScript, so there is no build step and nothing to install.

## Sections
- **Home:** full-screen coffee photo, logo, tagline and an "Order Now" button
- **About Us:** the story, inspired by the three rounds of the coffee ceremony (አቦል · ቶና · በረካ)
- **Menu:** Espresso, Macchiato, Cappuccino, Latte, Buna, Tea, Juice, Cake, priced in Birr. Tapping an item opens a WhatsApp order.
- **Gallery:** 6 photos with a click-to-enlarge viewer
- **Location & Contact:** address, phone, opening hours with an "open now" indicator, embedded Google Map and a Google Maps link
- **Floating WhatsApp button** on every screen

## Before going live: replace the sample details
| What | Where |
|---|---|
| WhatsApp number | `js/main.js`, the `WHATSAPP_NUMBER` line (format `2519XXXXXXXX`) |
| Phone number | `index.html`, search for `+251 900 000 000` (change both the `tel:` link and the text) |
| Address and map | `index.html`, the Address block, `map-link`, and the map `iframe` `src` |
| Opening hours | `index.html` (hours table) and `js/main.js` (the open-now check) |
| Menu prices | `js/main.js`, the `MENU` list |
| Story | `index.html`, the About section |

The phone number, address, hours and prices in this repo are **sample values**.

## Photos
All photos load from [Unsplash](https://unsplash.com) (free licence). To use your own photos, put them in an `images/` folder and change the URLs in `index.html` and `js/main.js`.

## Publish with GitHub Pages
In the repo, go to **Settings → Pages → Build and deployment**, set **Source** to "Deploy from a branch", choose **Branch `main`** and **`/ (root)`**, and save. After about a minute the site is live at
`https://<your-username>.github.io/triple-x3-coffee/`.

## File structure
```
index.html
css/style.css
js/main.js
```
