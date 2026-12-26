# Groundwork Studio

An independent design and development studio portfolio for hospitality, wellness, culture, and other people-led brands. The work cards are labeled concept projects so they do not read as client engagements.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Make it yours

- Edit the page configuration in `src/data/landing.ts`. Services, projects, process, pricing, and FAQ content each have their own file in `src/data/`.
- Replace `hello@groundwork.studio` with an inbox you own before publishing.
- Replace the concept projects with real work as it becomes available. Keep the concept label on any self-directed work.
- The landing, booking, and shared UI components are in `src/components/`.

The booking form validates the visitor's preferred date, name, and email, then opens a prefilled email draft. No booking data is stored by the site. A CMS or other backend is unnecessary for this single-page portfolio; add a booking service if you want requests delivered and confirmed automatically.

