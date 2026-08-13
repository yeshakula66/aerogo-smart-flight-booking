# AeroGo — Smart Flight Booking

A polished, fully static flight booking experience built for a hackathon. AeroGo lets you search, filter, sort, and "book" flights across major Indian cities — complete with fare comparison, seat selection, and a persistent booking history — all without a backend.

> ⚠️ This is a demo product. No real flights, payments, or personal data are involved. All flight data is mock data defined in `src/data/flights.js`, and bookings are saved only to your browser's `localStorage`.

## Features

- **Landing page** with a route-map hero and a search box supporting **one-way, round-trip, and multi-city** trips
- **Origin/destination pickers** across 8 Indian cities (Hyderabad, Mumbai, Delhi, Bangalore, Chennai, Kolkata, Goa, Pune), with a swap button and a passenger count selector (adults / children / infants)
- **Client-side validation** on search (same origin/destination, missing dates, return-before-departure, etc.)
- **Flight search results** — 24 mock flights across 5 airlines and multiple routes, each with airline, flight number, times, duration, stops, price, and fare type
- **Working filters**: airline, non-stop / one-stop, max price (slider), departure time window
- **Working sort**: cheapest, fastest, earliest departure, latest departure
- **Fare comparison**: Basic / Standard / Flex tiers with baggage, meal, cancellation, and seat-selection differences
- **Interactive seat map**: rows 1–20, seats A–F with an aisle, pre-occupied seats, single-seat selection, and a legend
- **Passenger details form** with real client-side validation (name, email, 10-digit phone, date of birth, gender) — you can't continue with invalid or missing data
- **Booking summary** with a clearly prominent total (base fare + taxes/fees)
- **Confirmation screen** with an animated success checkmark, a generated booking reference (e.g. `AG7K93P`), and a boarding-pass-style ticket stub
- **Booking history**, persisted to `localStorage`, that survives a page refresh and handles the empty state gracefully
- **Multi-city search**: add/remove up to 5 flight segments, each with its own origin, destination, and date
- **Fully responsive**: collapsing nav, stacked search form, drawer-style filters, and a scrollable seat map on mobile
- **Empty & error states** throughout: no flights on a route, no flights matching filters, invalid search, invalid form fields, no booking history

### Optional features implemented
Fare comparison, interactive seat map, passenger form, booking confirmation animation, localStorage booking history, and multi-city search are all implemented (see list above).

## Tech stack

- React 19 + Vite
- Plain JavaScript (no TypeScript)
- CSS custom properties for design tokens, component-scoped `<style>` blocks (no CSS framework)
- [lucide-react](https://lucide.dev/) for icons
- Browser `localStorage` for booking history persistence
- No backend, no database, no auth, no payment gateway, no real airline API — everything runs client-side

## Design notes

AeroGo uses a "boarding pass" visual language: a deep indigo hero with dotted flight-path routes, a dashed flight-path connector on every route (`.route-line`), and a perforated ticket stub on the confirmation screen. Type pairs a geometric display face (Space Grotesk) with Inter for body text and JetBrains Mono for flight numbers, times, and booking codes — echoing the monospace look of a real boarding pass.

## Project structure

```
src/
  components/
    Navbar.jsx          Top navigation, collapses to a mobile menu
    Hero.jsx             Landing hero wrapping the search box
    SearchBox.jsx         Trip-type tabs, origin/destination, dates, travelers
    MultiCitySearch.jsx   Add/remove segments for multi-city trips
    SearchResults.jsx     Combines filters + sort + flight list + empty states
    FlightCard.jsx        Individual flight result card
    FilterPanel.jsx       Airline / stops / price / time filters (drawer on mobile)
    SortBar.jsx            Sort pills + result count
    FareComparison.jsx    Basic / Standard / Flex fare tiers
    SeatMap.jsx            Interactive seat map
    PassengerForm.jsx     Validated passenger details form
    BookingSummary.jsx    Final review with prominent total
    Confirmation.jsx      Animated success screen + ticket stub
    BookingHistory.jsx    Past bookings, persisted via localStorage
    Footer.jsx
  data/
    flights.js            Airports, airlines, mock flight inventory, fare tiers
  hooks/
    useBookingHistory.js  Reads/writes booking history to localStorage
  utils/
    helpers.js             Currency/date formatting, seat map generator, booking refs
  App.jsx                  View state machine wiring the whole booking flow together
```

## State management

Plain React hooks only (`useState`, `useEffect`, `useMemo`) — no Redux. `App.jsx` holds the booking-flow state (selected flights per leg, fare, seat, passenger, current step) and passes it down as props. Booking history is the only state that needs to persist, so it's the only thing written to `localStorage`, via the `useBookingHistory` hook.

## How to run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

## Deployment

The build output in `dist/` is fully static, so it deploys anywhere that serves static files:

- **Vercel**: import the repo, framework preset "Vite", no environment variables needed.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: run `npm run build`, then push the contents of `dist/` to a `gh-pages` branch (or use an action like `peaceiris/actions-gh-pages`).

No server, database, or API keys are required for any of the above.

## Screenshots

_Add screenshots of the landing page, search results, seat map, and confirmation screen here before submission._

## Team

_Add your team name and member names here._

## Try it out

A sample end-to-end flow to test:

1. On the landing page, search **Hyderabad → Mumbai**, one-way, tomorrow's date.
2. On results, try the airline / stops / price filters and each sort option.
3. Select a flight, choose a fare tier, pick a seat, and fill in passenger details (try submitting with an invalid email or phone first to see validation).
4. Review the summary and confirm — note the generated booking reference.
5. Click "View Booking" to see it in **My Bookings**, then refresh the page to confirm it's still there.
6. Go back and try a **round-trip** or **multi-city** search to see the leg tabs and multi-segment summary.
