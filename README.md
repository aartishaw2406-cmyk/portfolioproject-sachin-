# Portfolio site (React + Vite)

A single-page, section-based site in the same format as thejayant.in:
sticky header with "now reading" + Ctrl K command palette, side drawer,
AI-answer hero demo, services accordion, animated results, process,
toolbox, about, journal, FAQ, validated contact form, final CTA, footer.

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build in dist/

## Customise
- Content:  src/data/site.js   (all text, numbers, links)
- Theme:    src/styles/theme.css (colours, fonts, radii)
- Form:     src/components/sections/Contact.jsx — replace the TODO with your endpoint
