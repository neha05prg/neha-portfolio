import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile } from "../data/site";
import SectionHeading from "./SectionHeading";
import Magnetic from "./Magnetic";

const initial = { name: "", email: "", subject: "", message: "" };

function Field({ id, label, children }) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] uppercase tracking-[0.22em] text-mist">{label}</span>
      {children}
    </label>
  );
}

const fieldClass =
  "mt-2 w-full border-0 border-b border-cream/20 bg-transparent px-0 py-3 text-cream outline-none transition placeholder:text-cream/25 focus:border-blush";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const nextErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) nextErrors.name = "Enter your name.";
  if (!email) nextErrors.email = "Enter your email address.";
  else if (!emailPattern.test(email)) nextErrors.email = "Enter a valid email address.";
  if (!subject) nextErrors.subject = "Enter a subject.";
  if (!message) nextErrors.message = "Enter a message.";

  return nextErrors;
}

export default function Contact() {
  const sendingRef = useRef(false);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (sendingRef.current) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus(null);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    sendingRef.current = true;
    setSending(true);
    setStatus(null);

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS environment variables are missing.");
      }

      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          reply_to: values.email.trim(),
        },
        { publicKey },
      );

      if (result.status !== 200) {
        throw result;
      }

      setValues(initial);
      setStatus({
        type: "success",
        text: "Thank you for reaching out! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Contact form submission failed.", {
        status: error?.status,
        text: error?.text || error?.message || "Unknown error",
      });
      setStatus({
        type: "error",
        text: "Oops! Something went wrong. Please try again.",
      });
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[46vh] w-[46vh] rounded-full bg-[radial-gradient(circle,rgba(154,48,66,0.35),transparent_68%)] blur-3xl" />
      <div className="relative mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="08"
            eyebrow="Contact"
            title="Have an Interesting Project in Mind?"
            italic
          />
          <ul className="mt-10 space-y-4 text-cream/85">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-blush" />
              {profile.email ? (
                <a href={`mailto:${profile.email}`} className="hover:text-cream">
                  {profile.email}
                </a>
              ) : (
                <span>Email on request</span>
              )}
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-cream"
              >
                <Linkedin size={16} className="text-blush" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-cream"
              >
                <Github size={16} className="text-blush" />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-6 lg:col-span-7 lg:pt-16">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="name" label="Name">
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={update}
                className={fieldClass}
              />
              {errors.name ? <p className="mt-2 text-sm text-blush">{errors.name}</p> : null}
            </Field>
            <Field id="email" label="Email">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={update}
                className={fieldClass}
              />
              {errors.email ? <p className="mt-2 text-sm text-blush">{errors.email}</p> : null}
            </Field>
          </div>
          <Field id="subject" label="Subject">
            <input id="subject" name="subject" value={values.subject} onChange={update} className={fieldClass} />
            {errors.subject ? <p className="mt-2 text-sm text-blush">{errors.subject}</p> : null}
          </Field>
          <Field id="message" label="Message">
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={update}
              className={`${fieldClass} resize-y`}
            />
            {errors.message ? <p className="mt-2 text-sm text-blush">{errors.message}</p> : null}
          </Field>
          <Magnetic>
            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="inline-flex items-center justify-center bg-burgundy px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-cream transition hover:bg-wine disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending..." : "Let’s Connect"}
            </button>
          </Magnetic>
          {status ? (
            <p
              className={`max-w-md text-sm leading-relaxed ${status.type === "error" ? "text-blush" : "text-cream/80"}`}
              role="status"
            >
              {status.text}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
