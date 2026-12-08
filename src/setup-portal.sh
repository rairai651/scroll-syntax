#!/bin/bash
# Run this from the ysse-main-portal project root.

if [ ! -f package.json ] || [ ! -d src ]; then
  echo "Run this from inside the ysse-main-portal folder (where package.json is)."
  exit 1
fi

mkdir -p src/assets/images src/assets/icons src/components src/pages src/layouts src/data

# ---------------------------------------------------------------- main.jsx
cat > src/main.jsx <<'EOF'
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
EOF

# ---------------------------------------------------------------- App.jsx
cat > src/App.jsx <<'EOF'
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Notices from "./pages/Notices";
import Programs from "./pages/Programs";
import ProgramDetails from "./pages/ProgramDetails";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="notices" element={<Notices />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:id" element={<ProgramDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
EOF

# ---------------------------------------------------------------- layout
cat > src/layouts/MainLayout.jsx <<'EOF'
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
EOF

# ---------------------------------------------------------------- components
cat > src/components/Navbar.jsx <<'EOF'
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/notices", label: "Notices" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          YSSE
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
EOF

cat > src/components/Footer.jsx <<'EOF'
import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-title">YSSE</h3>
          <p>
            Placeholder description of YSSE. Replace this with the official
            organisation information.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/notices">Notices</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Follow Us</h4>
          <ul className="footer-links">
            <li><a href="#">Facebook (placeholder)</a></li>
            <li><a href="#">LinkedIn (placeholder)</a></li>
            <li><a href="#">YouTube (placeholder)</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} YSSE. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
EOF

cat > src/components/Button.jsx <<'EOF'
import { Link } from "react-router-dom";

function Button({ to, onClick, type = "button", variant = "primary", children }) {
  const className = `btn btn-${variant}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export default Button;
EOF

cat > src/components/PageHeader.jsx <<'EOF'
function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
EOF

cat > src/components/NoticeCard.jsx <<'EOF'
import { useState } from "react";
import Button from "./Button";

function NoticeCard({ notice }) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(notice.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="card notice-card">
      <div className="card-meta">
        <span className="badge">{notice.category}</span>
        <span className="card-date">{formattedDate}</span>
      </div>
      <h3>{notice.title}</h3>
      <p>{notice.description}</p>
      {expanded && (
        <p className="card-extra">
          Sample content: the full notice text would appear here.
        </p>
      )}
      <Button variant="outline" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show Less" : "Read More"}
      </Button>
    </article>
  );
}

export default NoticeCard;
EOF

cat > src/components/ProgramCard.jsx <<'EOF'
import Button from "./Button";

function ProgramCard({ program }) {
  return (
    <article className="card program-card">
      {program.image ? (
        <img src={program.image} alt={program.title} className="card-image" />
      ) : (
        <div className="card-image placeholder">Sample Image</div>
      )}
      <div className="card-body">
        <span className="badge">{program.category}</span>
        <h3>{program.title}</h3>
        <p>{program.shortDescription}</p>
        <p className="card-duration">Duration: {program.duration}</p>
        <Button to={`/programs/${program.id}`}>View Details</Button>
      </div>
    </article>
  );
}

export default ProgramCard;
EOF

# ---------------------------------------------------------------- data
cat > src/data/about.js <<'EOF'
// PLACEHOLDER CONTENT: replace with verified YSSE information.
export const activities = [
  {
    id: 1,
    icon: "🎓",
    title: "Training & Development",
    description: "Placeholder description of skills training activities.",
  },
  {
    id: 2,
    icon: "🤝",
    title: "Community Engagement",
    description: "Placeholder description of community and volunteering work.",
  },
  {
    id: 3,
    icon: "💡",
    title: "Technology & Innovation",
    description: "Placeholder description of technology-focused activities.",
  },
];

// No real figures are available, so these are labelled placeholders.
export const impactItems = [
  { id: 1, label: "Participants reached", value: "[Placeholder]" },
  { id: 2, label: "Programs conducted", value: "[Placeholder]" },
  { id: 3, label: "Partner organisations", value: "[Placeholder]" },
];
EOF

# ---------------------------------------------------------------- pages
cat > src/pages/Home.jsx <<'EOF'
import Button from "../components/Button";
import ProgramCard from "../components/ProgramCard";
import NoticeCard from "../components/NoticeCard";
import programs from "../data/programs";
import notices from "../data/notices";
import heroImage from "../assets/images/hero.png";

function Home() {
  const featuredPrograms = programs.slice(0, 3);
  const latestNotices = notices.slice(-3).reverse();

  return (
    <>
      {/* 1. Hero */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1>Welcome to the YSSE Main Portal</h1>
            <p>
              Placeholder introduction to YSSE. Replace this text with the
              official description of the organisation.
            </p>
            <Button to="/programs">Explore Programs</Button>
          </div>
        </div>
      </section>

      {/* 2. About preview */}
      <section className="container section about-preview">
        <h2 className="section-title">About YSSE</h2>
        <p>
          Placeholder text giving a short overview of YSSE's purpose and
          activities. This will be replaced with verified information.
        </p>
        <Button to="/about" variant="outline">
          Learn More
        </Button>
      </section>

      {/* 3. Featured programs */}
      <section className="section section-soft">
        <div className="container">
          <h2 className="section-title">Featured Programs</h2>
          <div className="card-grid">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
          <div className="section-action">
            <Button to="/programs">View All Programs</Button>
          </div>
        </div>
      </section>

      {/* 4. Latest notices */}
      <section className="container section">
        <h2 className="section-title">Latest Notices</h2>
        <div className="card-grid">
          {latestNotices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
        <div className="section-action">
          <Button to="/notices">View All Notices</Button>
        </div>
      </section>

      {/* 5. Call to action */}
      <section className="cta">
        <div className="container">
          <h2>Get Involved</h2>
          <p>Explore opportunities or reach out to learn more about YSSE.</p>
          <Button to="/contact" variant="light">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}

export default Home;
EOF

cat > src/pages/About.jsx <<'EOF'
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import { activities, impactItems } from "../data/about";

function About() {
  return (
    <>
      <PageHeader
        title="About YSSE"
        subtitle="Learn who we are and what we do"
      />

      {/* 1. Introduction */}
      <section className="container section about-intro">
        <h2 className="section-title">Who We Are</h2>
        <p>
          Placeholder introduction to YSSE, explaining its purpose and overall
          activities. Replace this with the official description.
        </p>
      </section>

      {/* 2. Mission & Vision */}
      <section className="section section-soft">
        <div className="container two-col">
          <div className="info-box">
            <h2>Our Mission</h2>
            <p>Placeholder mission statement. Replace with the official text.</p>
          </div>
          <div className="info-box">
            <h2>Our Vision</h2>
            <p>Placeholder vision statement. Replace with the official text.</p>
          </div>
        </div>
      </section>

      {/* 3. What we do */}
      <section className="container section">
        <h2 className="section-title">What We Do</h2>
        <div className="card-grid">
          {activities.map((item) => (
            <article key={item.id} className="card activity-card">
              <span className="activity-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Impact */}
      <section className="section section-soft">
        <div className="container">
          <h2 className="section-title">Our Impact</h2>
          <p className="sample-note">
            Figures below are placeholders until verified information is
            available.
          </p>
          <div className="card-grid">
            {impactItems.map((item) => (
              <div key={item.id} className="card impact-card">
                <p className="impact-value">{item.value}</p>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Get involved */}
      <section className="cta">
        <div className="container">
          <h2>Get Involved</h2>
          <p>Explore our programs or contact us to learn more.</p>
          <div className="cta-buttons">
            <Button to="/programs" variant="light">
              Explore Programs
            </Button>
            <Button to="/contact" variant="light">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
EOF

cat > src/pages/Notices.jsx <<'EOF'
import PageHeader from "../components/PageHeader";
import NoticeCard from "../components/NoticeCard";
import notices from "../data/notices";

function Notices() {
  return (
    <>
      <PageHeader
        title="Notices"
        subtitle="Sample announcements for demonstration only"
      />
      <section className="container section">
        {notices.length === 0 ? (
          <p className="empty-state">No notices are available right now.</p>
        ) : (
          <div className="card-grid">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Notices;
EOF

cat > src/pages/Programs.jsx <<'EOF'
import PageHeader from "../components/PageHeader";
import ProgramCard from "../components/ProgramCard";
import programs from "../data/programs";

function Programs() {
  return (
    <>
      <PageHeader
        title="Programs"
        subtitle="Sample programs for demonstration only"
      />
      <section className="container section">
        {programs.length === 0 ? (
          <p className="empty-state">No programs are available right now.</p>
        ) : (
          <div className="card-grid">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Programs;
EOF

cat > src/pages/ProgramDetails.jsx <<'EOF'
import { useParams } from "react-router-dom";
import programs from "../data/programs";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";

function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find((item) => item.id === Number(id));

  if (!program) {
    return (
      <section className="container section not-found">
        <h1>Program Not Found</h1>
        <p>Sorry, no program exists with the ID "{id}".</p>
        <Button to="/programs">Back to Programs</Button>
      </section>
    );
  }

  return (
    <>
      <PageHeader title={program.title} subtitle={program.category} />
      <section className="container section details">
        {program.image ? (
          <img src={program.image} alt={program.title} className="details-image" />
        ) : (
          <div className="details-image placeholder">Sample Image</div>
        )}

        <div className="details-content">
          <h2>About this program</h2>
          <p>{program.fullDescription}</p>

          <ul className="details-list">
            <li><strong>Category:</strong> {program.category}</li>
            <li><strong>Duration:</strong> {program.duration}</li>
            <li><strong>Mode:</strong> {program.mode}</li>
            <li><strong>Eligibility:</strong> {program.eligibility}</li>
          </ul>

          <p className="sample-note">
            This is sample information for demonstration only.
          </p>

          <Button to="/programs" variant="outline">
            ← Back to Programs
          </Button>
        </div>
      </section>
    </>
  );
}

export default ProgramDetails;
EOF

cat > src/pages/NotFound.jsx <<'EOF'
import Button from "../components/Button";

function NotFound() {
  return (
    <section className="container section not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Button to="/">Go to Home</Button>
    </section>
  );
}

export default NotFound;
EOF

cat > src/pages/Contact.jsx <<'EOF'
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data) => {
    const newErrors = {};

    if (!data.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!data.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!data.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    if (!data.message.trim()) {
      newErrors.message = "Message is required.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Frontend-only demo: nothing is sent or stored anywhere.
    setSubmitted(true);
    setValues(initialValues);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Send an inquiry using the form below"
      />
      <section className="container section">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submitted && (
            <div className="alert alert-success" role="status">
              Form submitted successfully. This is a frontend-only demo, so
              your message has not been sent or stored.
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              className={errors.subject ? "input-error" : ""}
            />
            {errors.subject && <p className="error-text">{errors.subject}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={values.message}
              onChange={handleChange}
              className={errors.message ? "input-error" : ""}
            />
            {errors.message && <p className="error-text">{errors.message}</p>}
          </div>

          <Button type="submit">Send Inquiry</Button>
        </form>
      </section>
    </>
  );
}

export default Contact;
EOF

# ---------------------------------------------------------------- index.css
cat > src/index.css <<'EOF'
/* ---------- Reset & variables ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --primary: #1b5e20;
  --primary-dark: #124116;
  --accent: #f9a825;
  --text: #1f2933;
  --text-light: #52606d;
  --bg: #ffffff;
  --bg-soft: #f4f7f4;
  --border: #dde3dd;
  --radius: 10px;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

body {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.6;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

.container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* ---------- Layout shell ---------- */
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

/* ---------- Navbar ---------- */
.navbar {
  background: var(--primary);
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
}

.logo {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  gap: 0.5rem;
}

.nav-link {
  padding: 0.5rem 0.9rem;
  border-radius: 6px;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.15);
}

.nav-link.active {
  background: var(--accent);
  color: #1f2933;
  font-weight: 700;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.6rem;
  cursor: pointer;
}

/* ---------- Footer ---------- */
.footer {
  background: var(--primary-dark);
  color: #e6efe6;
  margin-top: 3rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 2rem;
  padding: 2.5rem 1rem;
}

.footer-title {
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.footer h4 {
  margin-bottom: 0.6rem;
}

.footer-links li {
  margin-bottom: 0.4rem;
}

.footer-links a:hover {
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  padding: 1rem;
  font-size: 0.9rem;
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-block;
  padding: 0.65rem 1.3rem;
  border-radius: 6px;
  border: 2px solid transparent;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  transition: background 0.2s, color 0.2s;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}

.btn-primary:hover {
  background: var(--primary-dark);
}

.btn-outline {
  background: transparent;
  color: var(--primary);
  border-color: var(--primary);
}

.btn-outline:hover {
  background: var(--primary);
  color: #fff;
}

.btn-light {
  background: #fff;
  color: var(--primary);
}

.btn-light:hover {
  background: var(--accent);
  color: #1f2933;
}

/* ---------- Page header ---------- */
.page-header {
  background: var(--bg-soft);
  border-bottom: 1px solid var(--border);
  padding: 2.5rem 0;
  text-align: center;
}

.page-header h1 {
  font-size: 2rem;
  color: var(--primary);
}

.page-header p {
  color: var(--text-light);
  margin-top: 0.5rem;
}

/* ---------- Shared section spacing ---------- */
.section {
  padding: 2.5rem 0;
}

.section-title {
  color: var(--primary);
  font-size: 1.7rem;
  margin-bottom: 1.25rem;
}

.section-soft {
  background: var(--bg-soft);
}

.section-action {
  text-align: center;
  margin-top: 1.75rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.empty-state {
  text-align: center;
  color: var(--text-light);
  padding: 2rem 0;
}

.sample-note {
  font-size: 0.85rem;
  font-style: italic;
  color: var(--text-light);
}

/* ---------- Cards ---------- */
.card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.notice-card {
  padding: 1.25rem;
  gap: 0.75rem;
  align-items: flex-start;
}

.card h3 {
  color: var(--primary);
  font-size: 1.15rem;
}

.card p {
  color: var(--text-light);
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
  font-size: 0.85rem;
}

.card-date {
  color: var(--text-light);
}

.card-extra {
  font-style: italic;
}

.badge {
  display: inline-block;
  background: var(--bg-soft);
  color: var(--primary);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.15rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  align-self: flex-start;
}

.card-image {
  width: 100%;
  height: 170px;
  object-fit: cover;
}

.card-image.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-soft);
  color: var(--text-light);
  font-weight: 600;
}

.card-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  flex: 1;
}

.card-duration {
  font-size: 0.9rem;
}

/* ---------- Home page ---------- */
.hero {
  background-size: cover;
  background-position: center;
  background-color: var(--primary);
}

.hero-overlay {
  background: rgba(18, 65, 22, 0.75);
  padding: 5rem 0;
}

.hero-content {
  color: #fff;
  text-align: center;
  max-width: 750px;
}

.hero-content h1 {
  font-size: 2.4rem;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
}

.hero-content .btn-primary {
  background: var(--accent);
  color: #1f2933;
}

.about-preview {
  text-align: center;
  max-width: 750px;
}

.about-preview p {
  color: var(--text-light);
  margin-bottom: 1.25rem;
}

.cta {
  background: var(--primary);
  color: #fff;
  text-align: center;
  padding: 3.5rem 0;
  margin-top: 2rem;
}

.cta h2 {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.cta p {
  margin-bottom: 1.25rem;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}

/* ---------- About page ---------- */
.about-intro {
  max-width: 800px;
  text-align: center;
}

.about-intro p {
  color: var(--text-light);
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.info-box {
  background: #fff;
  border: 1px solid var(--border);
  border-left: 5px solid var(--primary);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.5rem;
}

.info-box h2 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.info-box p {
  color: var(--text-light);
}

.activity-card {
  padding: 1.5rem;
  text-align: center;
  gap: 0.5rem;
}

.activity-icon {
  font-size: 2.2rem;
}

.impact-card {
  padding: 1.5rem;
  text-align: center;
}

.impact-card .impact-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--primary);
}

/* ---------- Program details ---------- */
.details {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 2rem;
  align-items: start;
}

.details-image {
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: var(--radius);
}

.details-image.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-soft);
  border: 1px solid var(--border);
  color: var(--text-light);
  font-weight: 600;
}

.details-content h2 {
  color: var(--primary);
  margin-bottom: 0.75rem;
}

.details-content p {
  margin-bottom: 1rem;
}

.details-list {
  margin: 1rem 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.details-list li {
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--border);
}

.details-list li:last-child {
  border-bottom: none;
}

/* ---------- Not found pages ---------- */
.not-found {
  text-align: center;
  padding: 4rem 1rem;
}

.not-found h1 {
  font-size: 3rem;
  color: var(--primary);
}

.not-found p {
  color: var(--text-light);
  margin: 1rem 0 1.5rem;
}

/* ---------- Contact form ---------- */
.contact-form {
  max-width: 600px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.1rem;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  font: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: 2px solid var(--primary);
  border-color: var(--primary);
}

.form-group .input-error {
  border-color: #c62828;
}

.error-text {
  color: #c62828;
  font-size: 0.85rem;
  margin-top: 0.3rem;
}

.alert {
  padding: 0.85rem 1rem;
  border-radius: 6px;
  margin-bottom: 1.25rem;
}

.alert-success {
  background: #e8f5e9;
  color: #1b5e20;
  border: 1px solid #a5d6a7;
}

/* ---------- Responsive (keep at the end) ---------- */
@media (max-width: 768px) {
  .menu-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--primary);
    padding: 0.5rem 1rem 1rem;
  }

  .nav-links.open {
    display: flex;
  }

  .footer-grid {
    grid-template-columns: 1fr;
  }

  .hero-overlay {
    padding: 3rem 0;
  }

  .hero-content h1 {
    font-size: 1.8rem;
  }

  .two-col {
    grid-template-columns: 1fr;
  }

  .details {
    grid-template-columns: 1fr;
  }

  .details-image {
    height: 220px;
  }
}
EOF

# Remove the unused Vite demo stylesheet if it is still around
rm -f src/App.css

echo ""
echo "Done. File sizes (none should be 0):"
wc -c src/*.jsx src/components/*.jsx src/layouts/*.jsx src/pages/*.jsx src/data/*.js src/index.css