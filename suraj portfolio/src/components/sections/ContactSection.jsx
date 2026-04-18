import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaArrowUpRightFromSquare, FaEnvelope, FaPhone } from "react-icons/fa6";
import SectionIntro from "../ui/SectionIntro";

export default function ContactSection({ personal }) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formState.name,
            from_email: formState.email,
            subject: formState.subject,
            message: formState.message,
            to_name: personal.name
          },
          publicKey
        );

        setStatus({ type: "success", message: "Message sent successfully through EmailJS." });
      } else {
        const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(formState.subject || "Portfolio enquiry")}&body=${encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
        )}`;

        window.location.href = mailtoUrl;
        setStatus({
          type: "info",
          message: "EmailJS keys are not configured yet, so a pre-filled email draft was opened instead."
        });
      }

      setFormState({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Message delivery failed. Please retry after checking EmailJS configuration."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Contact"
          title="Start a conversation"
          description="The contact module is wired for EmailJS and includes direct shortcuts for email, phone, and resume access."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <div className="glass-card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyanova/20 bg-cyanova/10 text-cyanova">
                <FaEnvelope />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">Email</h3>
              <p className="mt-3 muted-copy">{personal.email}</p>
            </div>

            <div className="glass-card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-biosignal/20 bg-biosignal/10 text-biosignal">
                <FaPhone />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">Phone</h3>
              <p className="mt-3 muted-copy">{personal.phone}</p>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-display text-xl font-bold">Links</h3>
              <div className="mt-4 space-y-3">
                {personal.socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
                  >
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] soft-copy">{link.label}</p>
                      <p className="mt-1">{link.value}</p>
                    </div>
                    <FaArrowUpRightFromSquare className="text-cyanova" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <label>
                <span className="mb-2 block text-sm font-medium muted-copy">Your name</span>
                <input className="input-shell" name="name" value={formState.name} onChange={handleChange} required />
              </label>
              <label>
                <span className="mb-2 block text-sm font-medium muted-copy">Email</span>
                <input
                  className="input-shell"
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="md:col-span-2">
                <span className="mb-2 block text-sm font-medium muted-copy">Subject</span>
                <input className="input-shell" name="subject" value={formState.subject} onChange={handleChange} required />
              </label>
              <label className="md:col-span-2">
                <span className="mb-2 block text-sm font-medium muted-copy">Message</span>
                <textarea
                  rows="6"
                  className="input-shell"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col items-start gap-4">
              <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
              {status.message ? (
                <p
                  className={`text-sm ${
                    status.type === "success"
                      ? "text-biosignal"
                      : status.type === "error"
                        ? "text-rose-300"
                        : "text-cyanova"
                  }`}
                >
                  {status.message}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
