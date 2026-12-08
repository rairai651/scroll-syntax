import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import IconBadge from "../components/IconBadge";
import Reveal from "../components/Reveal";
import Bonfire from "../components/Bonfire";
import HoldButton from "../components/HoldButton";

const MAX_MESSAGE = 500;

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const quickSubjects = ["General inquiry", "Programs", "Internship", "Partnership"];

const infoItems = [
  { id: 1, icon: "mail", title: "Email", text: "[Placeholder email address]" },
  { id: 2, icon: "map-pin", title: "Location", text: "[Placeholder address]" },
  { id: 3, icon: "clock", title: "Office hours", text: "[Placeholder hours]" },
];

const inputBase =
  "w-full rounded-xl border bg-cream/40 px-4 py-3 text-ink placeholder:text-ink/40 transition focus:outline-none focus:ring-4 dark:bg-ink-deep/40 dark:text-cream dark:placeholder:text-cream/40";
const inputOk =
  "border-ink/20 hover:border-ink/40 focus:border-ink focus:ring-sky/50 dark:border-white/20 dark:hover:border-white/40 dark:focus:border-mint dark:focus:ring-mint/20";
const inputError =
  "border-red-500 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-500/30";

function inputClass(hasError) {
  return `${inputBase} ${hasError ? inputError : inputOk}`;
}

function validate(data) {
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
}

function Label({ htmlFor, children }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-semibold text-ink dark:text-cream"
    >
      {children}
    </label>
  );
}

function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p
      role="alert"
      className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400"
    >
      {children}
    </p>
  );
}

function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const hasErrors = Object.keys(errors).length > 0;

  function updateField(name, value) {
    const updated = { ...values, [name]: value };
    setValues(updated);
    setSubmitted(false);

    if (errors[name]) {
      const fieldError = validate(updated)[name];
      const next = { ...errors };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      setErrors(next);
    }
  }

  function handleChange(e) {
    updateField(e.target.name, e.target.value);
  }

  // Pressing the button: only light the fire if the form is valid.
  // Otherwise show the validation messages and do not submit.
  function checkBeforeBurn() {
    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false);
      return false;
    }
    return true;
  }

  // The fire has burnt all the way: this is the submit.
  function confirmSubmit() {
    // Frontend-only demo: nothing is sent or stored anywhere.
    setSubmitted(true);
    setValues(initialValues);
    setErrors({});
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Send an inquiry using the form below"
      />

      <section className="mx-auto -mt-10 grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-5">
        {/* Info cards */}
        <aside className="space-y-4 lg:col-span-2">
          {infoItems.map((item, index) => (
            <Reveal key={item.id} variant="left" delay={index * 120}>
              <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-ink-soft">
                <IconBadge name={item.icon} />
                <div>
                  <h3 className="font-display text-lg text-ink dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-ink/70 dark:text-cream/70">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal variant="left" delay={360}>
            <div className="rounded-2xl bg-linear-to-br from-ink to-ink-soft p-6 text-cream shadow-lg">
              <p className="font-display text-lg text-white">
                Frontend-only demo
              </p>
              <p className="mt-2 text-sm text-cream/80">
                Contact details above are placeholders. Nothing you type in
                this form is sent or stored.
              </p>
            </div>
          </Reveal>
        </aside>

        {/* Form: hold the button and the card burns away */}
        <Reveal variant="right" className="lg:col-span-3">
          <Bonfire
            canIgnite={checkBeforeBurn}
            onBurnt={confirmSubmit}
            className="rounded-3xl border border-ink/10 bg-white shadow-lg dark:border-white/10 dark:bg-ink-soft"
            night={({ bringBack }) => (
              <div className="max-w-sm text-white">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
                  <span className="h-2 w-2 rounded-full bg-teal-300" />
                  Demo only
                </p>
                <h3 className="mt-4 font-display text-4xl sm:text-5xl">
                  Quiet now.
                </h3>
                <p className="mt-3 text-cream/75">
                  Your inquiry passed validation. This is a frontend-only demo,
                  so your message has not been sent or stored.
                </p>
                <button
                  type="button"
                  onClick={bringBack}
                  className="mt-6 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
                >
                  Bring the form back
                </button>
              </div>
            )}
          >
            {({ holdProps, holding, progress, denied }) => (
              <form
                noValidate
                onSubmit={(e) => e.preventDefault()}
                className="p-6 sm:p-8"
              >
                {submitted && (
                  <div
                    role="status"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-200"
                  >
                    <Icon name="check-circle" className="mt-0.5 h-6 w-6 shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold">Form submitted successfully.</p>
                      <p className="text-sm">
                        This is a frontend-only demo, so your message has not
                        been sent or stored.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      aria-label="Dismiss message"
                      className="rounded-full p-1 hover:bg-emerald-100 dark:hover:bg-white/10"
                    >
                      <Icon name="x" className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {hasErrors && (
                  <div
                    role="alert"
                    className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300"
                  >
                    <Icon name="alert-circle" className="h-5 w-5 shrink-0" />
                    Please fix the highlighted fields and try again.
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={values.name}
                      onChange={handleChange}
                      className={inputClass(errors.name)}
                    />
                    <ErrorText>{errors.name}</ErrorText>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      className={inputClass(errors.email)}
                    />
                    <ErrorText>{errors.email}</ErrorText>
                  </div>
                </div>

                <div className="mt-5">
                  <Label htmlFor="subject">Subject</Label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What is this about?"
                    value={values.subject}
                    onChange={handleChange}
                    className={inputClass(errors.subject)}
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quickSubjects.map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => updateField("subject", subject)}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          values.subject === subject
                            ? "border-ink bg-ink text-mint dark:border-mint dark:bg-mint dark:text-ink-deep"
                            : "border-ink/20 text-ink hover:border-ink dark:border-white/20 dark:text-cream dark:hover:border-mint"
                        }`}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                  <ErrorText>{errors.subject}</ErrorText>
                </div>

                <div className="mt-5">
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    maxLength={MAX_MESSAGE}
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={handleChange}
                    className={`${inputClass(errors.message)} resize-y`}
                  />
                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    <div>
                      <ErrorText>{errors.message}</ErrorText>
                    </div>
                    <span className="ml-auto text-xs text-ink/50 dark:text-cream/50">
                      {values.message.length}/{MAX_MESSAGE}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <HoldButton
                    holdProps={holdProps}
                    holding={holding}
                    progress={progress}
                    denied={denied}
                  >
                    Hold to send inquiry
                  </HoldButton>
                </div>
              </form>
            )}
          </Bonfire>
        </Reveal>
      </section>
    </>
  );
}

export default Contact;
