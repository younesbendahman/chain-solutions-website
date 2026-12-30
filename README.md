# Chain Solutions — Landingspagina

Moderne, lichte landingspagina voor **Chain Solutions**, gebouwd met **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** en **Framer Motion**.

## Snel starten

```bash
npm install
npm run dev
```

Open daarna `http://localhost:3000`.

## Google Agenda-boekingspagina koppelen

Alle centrale instellingen en teksten staan in [`src/lib/site.ts`](./src/lib/site.ts):

1. Open Google Agenda en ga naar uw **Afspraakplanning**.
2. Klik op **Delen** → **Website insluiten** en kopieer de URL die achter `src="..."` staat.
   (Voorbeeld: `https://calendar.google.com/calendar/appointments/schedules/AcZssZ...?gv=true`)
3. Plak die URL in `src/lib/site.ts` bij `googleBookingUrl`.
4. (Optioneel) Vul uw contact e-mailadres in bij `email`.

Zodra `googleBookingUrl` is ingevuld, werkt de live Google Agenda zowel in de **pop-up** (bij elke *Plan kennismaking*-knop) als in de **ingebedde boekingskaart** onderaan de pagina.

## Makkelijk live zetten (Vercel)

1. Push dit project naar een GitHub-repository.
2. Ga naar [vercel.com](https://vercel.com), log in met GitHub en kies **Add New Project**.
3. Selecteer de repository — Vercel herkent Next.js automatisch.
4. Klik op **Deploy**. Uw site staat binnen een minuut live met gratis SSL.
5. Koppel daarna eventueel uw eigen domeinnaam (bijv. `chain-solutions.nl`) onder **Settings → Domains**.
