# YSSE Main Portal (React + Tailwind CSS)

A responsive multi-page website for the future YSSE Main Portal, built as the Week 8 internship assignment. It upgrades the Week 7 React Router portal by replacing the hand-written CSS with Tailwind CSS utility classes, keeping all the existing routing, search, filtering and form functionality.

> All notices, programs, events and about-page content are **sample data** for demonstration only. They are not real YSSE announcements, programs, events or statistics.

## Features

- Pages: Home, About, Notices, Programs, Program Details, Contact and a custom 404 page
- Client-side routing with React Router DOM and a shared layout (`Outlet`)
- Responsive navbar with active link states and a mobile menu
- Home page with hero, About preview, Programs, Latest Notices, Upcoming Events, call to action and footer
- Notices page with search, category filters, sorting and an empty state
- Programs page with category filters, and a dynamic Program Details page (`/programs/:id`) with a not-found message
- Contact form with controlled inputs, validation, error messages and a success message (frontend only: nothing is sent or stored)
- Light and dark mode, subtle scroll and page-transition animations, a scroll progress bar and a back-to-top button

## Technologies Used

- React (Vite)
- React Router DOM
- Tailwind CSS v4 (with the `@tailwindcss/vite` plugin)
- JavaScript (JSX)

## Tailwind CSS Notes

- Tailwind is loaded in `src/index.css` with `@import "tailwindcss";`
- The project theme (colours, fonts and animations) is defined in the `@theme` block of `src/index.css`
- Layouts use Flexbox and Grid utilities; responsiveness uses the `sm:`, `md:` and `lg:` prefixes
- Hover, focus and dark-mode styles use the `hover:`, `focus:` and `dark:` variants
- Shared components (Button, Badge, cards, section headings) keep the styling consistent across pages

## Installation and Running

1. Clone the repository:
   ```
   git clone https://github.com/rairai651/react-tailwind-portal.git
   ```
2. Go into the project folder:
   ```
   cd react-tailwind-portal
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```
5. Open the local address shown in the terminal (usually http://localhost:5173).

To check a production build, run `npm run build`.

## Project Structure

```
src/
├── assets/       hero image
├── components/   Navbar, Footer, Button, Badge, Icon, IconBadge, PageHeader,
│                 SectionHeading, Band, ProgramCard, NoticeCard, EventCard,
│                 FilterChip, EmptyState, ProgramArt, Reveal, Backdrop,
│                 ScrollProgress, BackToTop
├── data/         programs.js, notices.js, events.js, about.js
├── hooks/        useInView.js
├── layouts/      MainLayout.jsx
├── pages/        Home, About, Notices, Programs, ProgramDetails, Contact, NotFound
├── App.jsx       route definitions
├── index.css     Tailwind import and theme
└── main.jsx      entry point with BrowserRouter
```

## Routes

| Page | Route |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Notices | `/notices` |
| Programs | `/programs` |
| Program Details | `/programs/:id` |
| Contact | `/contact` |
| Not Found | `*` |

## Author

Raisha Afroz, YSSE Internship, Week 8
