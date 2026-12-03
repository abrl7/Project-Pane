/**
 * Every brand value the UI shows lives here (CLAUDE.md §1: name, logo and colours are not
 * decided). Colours/fonts are the matching design tokens in `theme.css`.
 * Contact details are fictional placeholders (555-01xx is reserved for fiction).
 */
export const brand = {
  name: "Project Pane",
  tagline: "Professional, insured window cleaning across Ontario.",
  region: "Ontario, Canada",
  contact: {
    phone: "(416) 555-0100",
    email: "hello@example.com",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
