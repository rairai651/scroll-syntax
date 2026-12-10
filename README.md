# YSSE Main Portal — Course & Program System (Week 10)

A responsive React and Tailwind CSS web application built for the **Youth School for Social Entrepreneurs (YSSE)** Main Portal assignment. It features a dynamic Course & Program System where visitors can browse and filter sample courses, inspect detailed syllabi, and apply through a validated multi-field enrollment workflow.

> **Disclaimer:** All courses, cohorts, schedules, and enrollment submissions in this application are sample frontend demonstration data and do not represent official live YSSE programs or backend submissions.

---

## Key Features

- **Course Listing (`/courses`):**
  - Renders 8 structured sample courses dynamically using reusable `CourseCard` and `CourseGrid` components.
  - Real-time search by course title, description, or topic (`SearchBar`).
  - Multi-criteria filtering by **Category** and **Difficulty Level** (`CourseFilter`) with one-click **Reset Filters** and empty-state feedback.
  - Optional interactive **Featured Deck** (`StackSlider`) toggle.
- **Dynamic Course Details (`/courses/:id`):**
  - Uses React Router `useParams()` to fetch and render course-specific banners, overview, learning objectives, numbered curriculum modules, prerequisites, and cohort schedule metadata.
  - Handles invalid or unknown course IDs gracefully with a Not-Found state and `Back to Courses` link.
- **Course Enrollment Page & Controlled Form (`/courses/:id/enroll`):**
  - Automatically pre-selects the chosen course from the route parameter while allowing selection across open courses.
  - Controlled inputs (`useState`, `onChange`, `onBlur`, `onSubmit`) for Full Name, Email Address, Phone Number, Institution/University, Current Education Level, Course Selection, Motivation (min 25 chars with live counter), and Relevant Experience (optional).
  - Client-side validation with field-level error feedback (`FormInput`, `FormError`) and a **Reset / Clear Form** action.
- **Enrollment Confirmation (`/enrollment-success`):**
  - Displays a mock confirmation reference ID, selected course summary, full applicant summary, frontend-demo disclaimer, and navigation back to the course catalog.
- **Morph Navbar & Dark Mode Backdrop:**
  - Floating dark pill navigation bar with spring-gliding active highlights, cross-blurring dropdown panels, and an interactive day/night room switch (`SideBSwitch`) paired with a `LetterGlitch` dark mode backdrop.

---

## Technology Stack

- **Frontend:** React 19, Vite 8, React Router DOM 7
- **Styling & Motion:** Tailwind CSS 4, GSAP
- **Mock REST API:** JSON Server (`db.json`) with automatic local dataset fallback (`src/data/courses.js`)

---

## Project Structure

```text
src/
├── components/
│   ├── CourseCard.jsx        # Reusable course card with image, badges, metadata & actions
│   ├── CourseGrid.jsx        # Responsive grid & empty/no-results states
│   ├── CourseFilter.jsx      # Combined category, difficulty level & reset controls
│   ├── SearchBar.jsx         # Controlled search input
│   ├── EnrollmentForm.jsx    # Controlled 8-field form with client-side validation
│   ├── FormInput.jsx         # Reusable input/select/textarea wrapper
│   ├── FormError.jsx         # Field-level validation error display
│   ├── Navbar.jsx            # Morphing pill navigation bar
│   └── Backdrop.jsx          # Day/night ambient & LetterGlitch background
├── data/
│   └── courses.js            # 8 structured sample courses (fallback dataset)
├── hooks/
│   └── useCourses.js         # Course fetching state hook
├── pages/
│   ├── Courses.jsx           # Course listing page (/courses)
│   ├── CourseDetails.jsx     # Dynamic course details page (/courses/:id)
│   ├── Enrollment.jsx        # Dedicated enrollment page (/courses/:id/enroll)
│   └── EnrollmentSuccess.jsx # Confirmation summary page (/enrollment-success)
├── services/
│   └── courseApi.js          # Fetch API layer with JSON Server + fallback support
└── App.jsx                   # Route definitions


## Installation & Setup

1. Clone the repository and install dependencies:

       git clone <your-github-repo-url>
       cd ysse-main-portal-week9
       npm install

2. (Optional) Start the Mock REST API (JSON Server on port 3000):

       npm run api

   If JSON Server is not running, the app automatically falls back to `src/data/courses.js` so all 8 courses still load cleanly.

3. Start the Vite development server:

       npm run dev

   Open `http://localhost:5173/courses` in your browser.

4. Build for production:

       npm run build
