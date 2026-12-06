import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";

function Contact() {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const [touched, setTouched] = useState({
    user_name: false,
    user_email: false,
    message: false,
  });

  const [errors, setErrors] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("idle"); // idle | sending | success | error
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === "user_name") {
      if (!trimmed) return "Please enter your full name.";
      if (!/^[A-Za-z\s.'-]+$/.test(trimmed))
        return "Name should only contain letters, spaces, and standard punctuation.";
      return "";
    }
    if (name === "user_email") {
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))
        return "Enter an email address in the format you@example.com.";
      return "";
    }
    if (name === "message") {
      if (!trimmed) return "Please enter your message or inquiry details.";
      return "";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear existing error immediately as the user fixes input
    if (errors[name]) {
      const nextError = validateField(name, value);
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [name]: "" }));
      }
    }

    if (statusMessage) {
      setStatusMessage("");
      setStatusType("idle");
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value && !touched[name]) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      user_name: validateField("user_name", formData.user_name),
      user_email: validateField("user_email", formData.user_email),
      message: validateField("message", formData.message),
    };

    setTouched({ user_name: true, user_email: true, message: true });
    setErrors(newErrors);

    if (newErrors.user_name) {
      setStatusMessage("Please correct the highlighted fields.");
      setStatusType("error");
      nameRef.current?.focus();
      return;
    }
    if (newErrors.user_email) {
      setStatusMessage("Please correct the highlighted fields.");
      setStatusType("error");
      emailRef.current?.focus();
      return;
    }
    if (newErrors.message) {
      setStatusMessage("Please correct the highlighted fields.");
      setStatusType("error");
      messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("Sending your message...");
    setStatusType("sending");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setIsSubmitting(false);
          setStatusMessage("Message sent successfully! We will respond shortly.");
          setStatusType("success");
          setFormData({ user_name: "", user_email: "", message: "" });
          setTouched({ user_name: false, user_email: false, message: false });
          setErrors({ user_name: "", user_email: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error);
          setIsSubmitting(false);
          setStatusMessage("Failed to send message. Please try again later.");
          setStatusType("error");
        }
      );
  };

  const fieldClasses = (fieldName) =>
    `ht-input w-full px-4 py-3 rounded-xl border bg-[#FBF9F5] text-[#18201B] focus:border-[#1B6B42] ${
      errors[fieldName]
        ? "border-[#b42318] bg-[#fef3f2]"
        : "border-[#18201B]/25"
    }`;

  return (
    <div className="bg-[#FBF9F5] text-[#18201B]">
      <PageHero
        eyebrow="Direct Inquiry"
        title="Contact Us"
        subtitle="We'd love to hear from you. Send us a message below."
        imageSrc="/assets/img/hero-section2.jpg"
        imageAlt="Himalayan Textile Industries studio in Nepal"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="py-16 md:py-24">
        <div className="editorial-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Information */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-2">
                  Reach Out
                </p>
                <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#14261C] mb-3">
                  Contact Info
                </h2>
                <p className="text-[#525E56] text-base leading-relaxed">
                  Reach out to us through any of the following channels for
                  wholesale fiber, yarn, fabric swatches, or custom partnerships:
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-[#F3EFE6] border border-[#E6DFD1] p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#14261C] text-[#FBF9F5] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#525E56] font-semibold">
                      Email
                    </h3>
                    <a
                      href="mailto:info@himalayantextile.com"
                      className="text-base font-medium text-[#1B6B42] hover:underline break-all"
                    >
                      info@himalayantextile.com
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F3EFE6] border border-[#E6DFD1] p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#14261C] text-[#FBF9F5] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#525E56] font-semibold">
                      Phone
                    </h3>
                    <a
                      href="tel:+9779841933455"
                      className="text-base font-medium text-[#1B6B42] hover:underline"
                    >
                      +977 9841933455
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F3EFE6] border border-[#E6DFD1] p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#14261C] text-[#FBF9F5] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#525E56] font-semibold">
                      Address
                    </h3>
                    <p className="text-base font-medium text-[#14261C]">
                      Liwang 02
                      <br />
                      Rolpa 22100, Nepal
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Inquiry Form */}
            <Reveal delay={100} className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-heading"
                className="rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] p-7 sm:p-10 shadow-sm space-y-6"
              >
                <h2
                  id="contact-form-heading"
                  className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C]"
                >
                  Send an Inquiry
                </h2>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#14261C] mb-1.5"
                  >
                    Full Name <span aria-hidden="true" className="text-[#b42318]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    type="text"
                    name="user_name"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.user_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.user_name ? "true" : "false"}
                    aria-describedby={errors.user_name ? "name-error" : undefined}
                    placeholder="Your Name"
                    className={fieldClasses("user_name")}
                  />
                  {errors.user_name && (
                    <p id="name-error" className="text-[#b42318] text-sm mt-1.5 font-medium">
                      Error: {errors.user_name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#14261C] mb-1.5"
                  >
                    Email Address <span aria-hidden="true" className="text-[#b42318]">*</span>
                  </label>
                  <span id="email-hint" className="block text-xs text-[#525E56] mb-1.5">
                    Format: you@example.com
                  </span>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    type="email"
                    name="user_email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={formData.user_email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.user_email ? "true" : "false"}
                    aria-describedby={
                      errors.user_email ? "email-hint email-error" : "email-hint"
                    }
                    placeholder="your@email.com"
                    className={fieldClasses("user_email")}
                  />
                  {errors.user_email && (
                    <p id="email-error" className="text-[#b42318] text-sm mt-1.5 font-medium">
                      Error: {errors.user_email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#14261C] mb-1.5"
                  >
                    Message <span aria-hidden="true" className="text-[#b42318]">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="Tell us about the fibers, yarns, or fabrics you are looking for..."
                    className={fieldClasses("message")}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-[#b42318] text-sm mt-1.5 font-medium">
                      Error: {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#14261C] hover:bg-[#1B6B42] disabled:opacity-60 text-[#FBF9F5] cursor-pointer font-semibold py-3.5 px-6 rounded-full transition-colors min-h-12"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>

                <div aria-live="polite" className="min-h-6 text-center">
                  {statusMessage && (
                    <p
                      className={`text-sm font-medium ${
                        statusType === "success"
                          ? "text-[#1B6B42]"
                          : statusType === "error"
                          ? "text-[#b42318]"
                          : "text-[#525E56]"
                      }`}
                    >
                      {statusMessage}
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>

          {/* Location Map */}
          <Reveal>
            <div className="contact-map-wrapper rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6]">
              <iframe
                title="Himalayan Textile Industries location map in Rolpa, Nepal"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3512.7890008687627!2d82.63087324208507!3d28.30471515000736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3997ddf0c876d2e9%3A0xfd4b62bd9905fe44!2sHimalayan%20Textile%20Industries!5e0!3m2!1sen!2snp!4v1747030788211!5m2!1sen!2snp"
                className="w-full h-72 md:h-[420px] border-0 block"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Contact;
