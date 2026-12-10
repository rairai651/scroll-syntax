# YSSE Main Portal — Course & Program System (Week 10)

A functional Course & Program System built with React, Vite, Tailwind CSS, and React Router for the YSSE Main Portal. Visitors can browse available courses, search and filter programs, view detailed course curricula, and submit demonstration enrollment applications with client-side validation and confirmation feedback.

## Features

- **Course Listing (`/courses`):** Dynamic `CourseCard` grid displaying 8 sample courses with real-time search (title & description), category and difficulty filters, reset filters, and empty-state feedback.
- **Dynamic Course Details (`/courses/:id`):** Uses `useParams()` to render course overview, learning objectives, curriculum, prerequisites, schedule/enrollment details, back navigation, and not-found handling for invalid course IDs.
- **Course Enrollment (`/courses/:id/enroll` & Unfurl Overlay):** Controlled React form auto-populated with the selected course, capturing Full Name, Email Address, Phone Number, Institution/University, Current Education Level, Course Selection, Motivation, and optional Relevant Experience.
- **Client-Side Validation & Confirmation:** Inline field-level validation for required fields, email format, phone format, and minimum text length, followed by a demonstration enrollment summary card and form reset option.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens with light and dark theme support.

## Technologies Used

- React 19 + Vite
- Tailwind CSS 4
- React Router DOM 7
- GSAP
- JSON Server (mock REST API fallback)

## Installation & Setup

1. Clone the repository:

       git clone https://github.com/rairai651/scroll-syntax.git
       cd scroll-syntax

2. Install dependencies:

       npm install

3. Start the local development server:

       npm run dev

4. (Optional) Start JSON Server for the mock REST API:

       npx json-server --watch db.json --port 3001
