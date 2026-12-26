# Carrio Motors

A production-style, responsive single-page automotive dealership demonstration built with HTML5, CSS3, JavaScript, Bootstrap 5, jQuery and jQuery AJAX.

## Run locally

Use VS Code Live Server or:

```sh
cd carrio-motors
python -m http.server 8000
```

Open `http://localhost:8000`. Do not open `index.html` through `file://` when AJAX JSON loading is required; browsers commonly block local JSON requests in that mode.

## Structure

- `index.html` — SPA shell and page sections
- `assets/css` — theme, responsive and motion styles
- `assets/js` — routing and feature modules
- `assets/data` — brands, vehicles, warranty and finance demo data
- `assets/images` — image folders
- `assets/videos/hero.mp4` — optional local hero video

## Demo status

All vehicle stock, specifications, prices, dealership details, testimonials, warranty terms, finance plans and offers are illustrative sample content. Nothing in this project represents a verified dealership agreement or current manufacturer offer. Customers must verify details with an authorized dealer.

## Customization

- Replace Unsplash image URLs in JSON and HTML with licensed local assets.
- Place an MP4 at `assets/videos/hero.mp4`; the existing hero poster remains as a fallback.
- Edit `assets/data/vehicles.json`, `brands.json`, `warranty.json` and `finance.json`.
- The gallery and featured cards are rendered by JavaScript from demo data.
- Contact and finance enquiries are stored locally or shown as notifications. No data is sent to a server.
- Geolocation is requested only after the visitor presses “Share Location”.

## Images and licensing

The demo uses remote Unsplash image URLs. Unsplash grants broad license use, but attribution is preferred. Replace remote assets with local licensed or owned images before commercial use. No official brand relationship or endorsement is implied.

## Browser compatibility

Designed for current Chrome, Firefox, Edge and Safari. Bootstrap 5 does not support Internet Explorer 11. IE11 compatibility would require Bootstrap 4.6, ES5-compatible code and polyfills as a separate implementation.

## Known limitations

- No backend or real inventory system
- No real email or booking transmission
- Local visit count is browser-specific
- Map is intentionally represented by a labeled placeholder
- External image and video availability depends on network access

## Future backend integration

- CRM and booking API
- Secure authentication
- Live inventory and manufacturer feeds
- Finance pre-qualification and lender integration
- Real geospatial map configuration
- Server-side newsletter and enquiry handling
- CMS for offers, team and warranty content

## Screenshot

Add project screenshots in this section before deployment.
