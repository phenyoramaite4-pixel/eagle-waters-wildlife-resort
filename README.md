# Eagle Waters Wildlife Resort — concept website

A responsive public website prototype for Eagle Waters Wildlife Resort, Hartbeespoort, designed by Clearpoint Technologies.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address Vite prints.
4. Run `npm run build` to create the production bundle in `dist/`; `npm run preview` previews it.

## Routes

- `/` home
- `/about` resort concept
- `/accommodation` discovery and type filters
- `/accommodation/:slug` stay detail
- `/experiences` suggested activities
- `/events` event browse, search and categories
- `/events/:slug` event detail and quantity selection
- `/events/register`, `/events/ticket` sample registration and QR ticket
- `/gallery` category filters and lightbox
- `/booking`, `/booking/results`, `/booking/checkout`, `/booking/confirmation` sample stay journey
- `/booking/day-visit`, `/booking/day-visit/confirmation` sample day pass
- `/contact` validated demonstration enquiry form and FAQ
- `/gate-demo` simulated access scenarios

## Project structure

`src/App.jsx` routes, page layouts, UI and sample customer journeys; `src/data/resort.js` brand, image URLs, sample stay types and rates; `src/data/experiences.js` sample event and experience content; `src/data/socialLinks.js` unconfigured social placeholders; `src/styles.css` responsive design system; `src/main.jsx` application entry point.

## Dependencies

React, React DOM, Vite, React Router DOM, Framer Motion, Lucide React and QRCode. All current demonstration content uses browser storage only.

## Accuracy and demo scope

All stay categories, capacity, facilities, rates, dates, event names, tickets, visitor passes and brand copy are illustrative. Stock photographs load from Unsplash and do not depict verified Eagle Waters facilities. The site currently uses image backdrops with fallbacks; no resort-approved video has been supplied. Social profile URLs, contact details, map pin, official guest quotes, inventory and rates require client input. Replace photo URLs and content in the data files after approval.

Forms do not transmit data. Booking, availability, registration, ticketing, payment and gate checks are simulations. The QR code contains only a random-looking demonstration reference, not guest personal data; it is not a secure credential and does not grant entry. The gate page has no camera connection, server validation, scan logs or access-control security. Accommodation access in a production system must support re-entry throughout an authorised stay.

## Production next steps

Obtain resort-approved brand, photography/video, contact and social details; confirm inventory, capacities, facilities, rates, event terms and visitor policy; build a secure backend with live inventory and reservation locking; integrate an approved payment provider with server-side verification; issue unpredictable access tokens and validate them server-side with expiry, revocation, duplicate rules, event/day entry policy, accommodation re-entry and staff roles; add notification delivery, privacy/terms review, analytics and operational acceptance testing. Do not deploy demo pricing or access rules as live information.
