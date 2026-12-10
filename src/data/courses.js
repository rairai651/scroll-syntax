// Sample demonstration course dataset synced with db.json for the YSSE Portal Week 10 assignment
export const SAMPLE_COURSES = [
  {
    "id": "1",
    "title": "Sample: Web Development Fundamentals",
    "description": "Learn the core building blocks of modern websites using semantic HTML, responsive CSS, and interactive JavaScript.",
    "category": "Technology",
    "duration": "8 Weeks",
    "level": "Beginner",
    "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "This sample introductory course guides learners from writing their first HTML document to styling responsive layouts and adding dynamic browser interactions with JavaScript. All course details are demonstration content only.",
    "objectives": [
      "Structure accessible, semantic web pages with HTML5",
      "Build responsive mobile-first layouts using modern CSS and Tailwind utilities",
      "Write clean JavaScript to handle DOM events and user interactions",
      "Deploy a multi-page static portfolio project"
    ],
    "curriculum": [
      "Module 1: How the Web Works & HTML5 Fundamentals",
      "Module 2: CSS Box Model, Flexbox & Responsive Grid",
      "Module 3: Utility-First Styling with Tailwind CSS",
      "Module 4: JavaScript Variables, Functions & DOM Events",
      "Module 5: Capstone Mini-Project & Code Review"
    ],
    "prerequisites": "Basic computer literacy and familiarity with using a web browser.",
    "enrollmentInfo": {
      "mode": "Online Live + Recorded Sessions (Sample)",
      "schedule": "Saturdays & Tuesdays, 8:00 PM – 9:30 PM",
      "cohortStart": "2026-12-20",
      "seats": "24 of 40 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "2",
    "title": "Sample: React & Modern Frontend Architecture",
    "description": "Master component-driven UI engineering, React Router navigation, hooks, and REST API integration.",
    "category": "Technology",
    "duration": "10 Weeks",
    "level": "Intermediate",
    "image": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "Designed for learners who already know JavaScript basics, this sample course covers reusable React components, client-side routing, controlled forms, and asynchronous data fetching with the Fetch API.",
    "objectives": [
      "Design modular, reusable React components using props and state",
      "Implement dynamic multi-page routing with React Router",
      "Build validated controlled forms and custom data-fetching hooks",
      "Manage loading, error, and empty UI states gracefully"
    ],
    "curriculum": [
      "Module 1: Modern ES6+ & React Component Mental Model",
      "Module 2: State, Effects & Custom Hooks",
      "Module 3: Dynamic Routing & URL Parameters with React Router",
      "Module 4: Controlled Forms & Client-Side Validation",
      "Module 5: Consuming REST APIs with Fetch & Final Portal Build"
    ],
    "prerequisites": "Working knowledge of HTML, CSS, and JavaScript (ES6+).",
    "enrollmentInfo": {
      "mode": "Online Interactive Track (Sample)",
      "schedule": "Sundays & Wednesdays, 8:30 PM – 10:00 PM",
      "cohortStart": "2027-01-04",
      "seats": "18 of 30 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "3",
    "title": "Sample: UI/UX Design & Prototyping Essentials",
    "description": "Learn user-centered design principles, wireframing, color hierarchy, and interactive prototyping.",
    "category": "Design",
    "duration": "6 Weeks",
    "level": "Beginner",
    "image": "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "Explore how thoughtful visual hierarchy, typography, and usability testing transform ideas into intuitive digital experiences. This is sample content for demonstration only.",
    "objectives": [
      "Apply typography, spacing, and color contrast principles effectively",
      "Translate user requirements into low- and high-fidelity wireframes",
      "Create reusable design tokens and component libraries",
      "Conduct lightweight usability walkthroughs and iterate on feedback"
    ],
    "curriculum": [
      "Module 1: Design Thinking & User Empathy",
      "Module 2: Layout Grids, Typography & Color Systems",
      "Module 3: Wireframing User Flows",
      "Module 4: Interactive Prototyping & Design Handoff"
    ],
    "prerequisites": "No prior design software experience required.",
    "enrollmentInfo": {
      "mode": "Hybrid Workshop (Sample)",
      "schedule": "Fridays, 3:00 PM – 5:30 PM",
      "cohortStart": "2026-12-26",
      "seats": "15 of 25 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "4",
    "title": "Sample: Youth Leadership & Team Facilitation",
    "description": "Develop practical communication, conflict resolution, and project leadership skills for student organizers.",
    "category": "Leadership",
    "duration": "6 Weeks",
    "level": "Beginner",
    "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Closing Soon",
    "overview": "A practical sample program focused on leading volunteer teams, running structured meetings, and motivating peers toward shared community goals.",
    "objectives": [
      "Facilitate productive team meetings and decision-making sessions",
      "Practice active listening and constructive feedback frameworks",
      "Delegate tasks clearly and track team milestones",
      "Navigate team disagreements with empathy and accountability"
    ],
    "curriculum": [
      "Module 1: Foundations of Servant & Peer Leadership",
      "Module 2: Clear Communication & Active Listening",
      "Module 3: Running Effective Meetings & Retrospectives",
      "Module 4: Conflict Resolution & Team Resilience"
    ],
    "prerequisites": "Open to all students and community volunteers.",
    "enrollmentInfo": {
      "mode": "In-Person & Online Cohort (Sample)",
      "schedule": "Saturdays, 11:00 AM – 1:00 PM",
      "cohortStart": "2026-12-18",
      "seats": "4 of 30 seats remaining (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "5",
    "title": "Sample: Career Readiness & Technical Portfolio Lab",
    "description": "Prepare standout CVs, GitHub portfolios, and structured interview strategies for internships and junior roles.",
    "category": "Career Development",
    "duration": "4 Weeks",
    "level": "Beginner",
    "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "Bridge the gap between academic coursework and internship applications with structured portfolio reviews, mock interviews, and communication drills.",
    "objectives": [
      "Craft a clear, impact-focused resume and LinkedIn profile",
      "Document projects professionally on GitHub with thorough READMEs",
      "Communicate project trade-offs during technical and behavioral interviews",
      "Build a 60-day internship application roadmap"
    ],
    "curriculum": [
      "Module 1: Resume & Profile Positioning",
      "Module 2: Showcasing Projects & GitHub Storytelling",
      "Module 3: Behavioral & Technical Mock Interviews",
      "Module 4: Networking & Internship Search Execution"
    ],
    "prerequisites": "At least one completed academic or personal project to showcase.",
    "enrollmentInfo": {
      "mode": "Online Cohort (Sample)",
      "schedule": "Thursdays, 7:30 PM – 9:00 PM",
      "cohortStart": "2026-12-24",
      "seats": "22 of 35 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "6",
    "title": "Sample: Social Entrepreneurship & Venture Validation",
    "description": "Turn community challenges into sustainable venture models through customer discovery and lean prototyping.",
    "category": "Entrepreneurship",
    "duration": "8 Weeks",
    "level": "Intermediate",
    "image": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "Learn how early-stage founders test assumptions, validate problem-solution fit, and build sustainable business models around social impact.",
    "objectives": [
      "Identify real community pain points through structured user interviews",
      "Map value propositions and revenue streams using a Lean Canvas",
      "Design low-cost MVP experiments to test market demand",
      "Deliver a crisp 5-minute venture pitch"
    ],
    "curriculum": [
      "Module 1: Problem Discovery & Customer Interviews",
      "Module 2: Value Proposition & Lean Canvas Modeling",
      "Module 3: Minimum Viable Product (MVP) Experiments",
      "Module 4: Unit Economics & Impact Measurement",
      "Module 5: Demo Day Pitch Preparation"
    ],
    "prerequisites": "Interest in startups, social impact, or problem-solving.",
    "enrollmentInfo": {
      "mode": "Hybrid Track (Sample)",
      "schedule": "Mondays & Thursdays, 8:00 PM – 9:30 PM",
      "cohortStart": "2027-01-08",
      "seats": "19 of 25 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "7",
    "title": "Sample: Data Analysis & Visualization with Python",
    "description": "Clean, analyze, and visualize real-world datasets using Python, Pandas, and clear storytelling charts.",
    "category": "Data & Analytics",
    "duration": "8 Weeks",
    "level": "Intermediate",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Open",
    "overview": "Build practical data literacy by learning how to inspect messy CSV datasets, compute summary metrics, and present actionable insights visually.",
    "objectives": [
      "Load, clean, and transform tabular datasets with Pandas",
      "Perform exploratory data analysis and group aggregations",
      "Design clear, honest charts that highlight key trends",
      "Publish an end-to-end exploratory data report"
    ],
    "curriculum": [
      "Module 1: Python Data Structures & Jupyter Workflow",
      "Module 2: Data Cleaning & Wrangling with Pandas",
      "Module 3: Exploratory Metrics & Segmentation",
      "Module 4: Visual Storytelling & Executive Reporting"
    ],
    "prerequisites": "Basic programming familiarity in any language.",
    "enrollmentInfo": {
      "mode": "Online Live Labs (Sample)",
      "schedule": "Wednesdays & Saturdays, 7:00 PM – 8:30 PM",
      "cohortStart": "2027-01-10",
      "seats": "14 of 30 seats available (Sample)",
      "fee": "Free (Frontend Demo)"
    }
  },
  {
    "id": "8",
    "title": "Sample: Full-Stack System Design & API Engineering",
    "description": "Architect scalable REST APIs, authentication flows, database schemas, and production deployment pipelines.",
    "category": "Technology",
    "duration": "12 Weeks",
    "level": "Advanced",
    "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    "enrollmentStatus": "Closed",
    "overview": "An advanced sample engineering track covering backend service architecture, relational data modeling, API security, and performance optimization.",
    "objectives": [
      "Design normalized relational schemas and RESTful API contracts",
      "Implement token-based authentication and role-based access control",
      "Handle caching, pagination, and background job queues",
      "Write automated integration tests and CI deployment workflows"
    ],
    "curriculum": [
      "Module 1: REST API Design & HTTP Semantics",
      "Module 2: Relational Modeling & Indexing Strategies",
      "Module 3: Authentication, Security & Rate Limiting",
      "Module 4: Caching, Testing & Production Observability"
    ],
    "prerequisites": "Prior experience building frontend and basic backend web applications.",
    "enrollmentInfo": {
      "mode": "Online Intensive (Sample)",
      "schedule": "Cohort Full — Next Intake TBA",
      "cohortStart": "2026-11-15",
      "seats": "0 of 20 seats available (Closed)",
      "fee": "Free (Frontend Demo)"
    }
  }
];

export default SAMPLE_COURSES;
