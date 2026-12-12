import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendEnrollmentConfirmationEmail(enrollmentData) {
  const toEmail = enrollmentData.applicant?.email || enrollmentData.email;
  const toName = enrollmentData.applicant?.fullName || enrollmentData.fullName;
  const courseTitle =
    enrollmentData.course?.title || enrollmentData.courseTitle || "YSSE Course";
  const referenceId =
    enrollmentData.referenceId || `YSSE-${Date.now().toString().slice(-6)}`;
  const submittedAt =
    enrollmentData.submittedAt || new Date().toLocaleString();

  if (!toEmail || !SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.warn("EmailJS credentials or recipient email missing.");
    return;
  }

  const templateParams = {
    to_email: toEmail,
    to_name: toName,
    course_title: courseTitle,
    reference_id: referenceId,
    submitted_at: submittedAt,
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
    publicKey: PUBLIC_KEY,
  });
}
