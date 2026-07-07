import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiMail, FiLinkedin, FiGithub, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  const { socials, location } = portfolioData.personalInfo;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email address";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) {
      tempErrors.message = "Message cannot be empty";
    } else if (formData.message.length < 10) {
      tempErrors.message = "Message must be at least 10 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast("Please fix the validation errors", "error");
      return;
    }

    setIsSubmitting(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      title: formData.subject,
      message: formData.message,
    };

    emailjs
      .send(
        "service_1sqxbpj",
        "template_90l5hzd",
        templateParams,
        "SxVlYt52j5pFbpbLm"
      )
      .then(() => {
        setIsSubmitting(false);
        showToast("Message sent successfully! Abhishek will get back to you soon.", "success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setIsSubmitting(false);
        showToast("Something went wrong. Please try again.", "error");
      });
  };

  const contactCards = [
    {
      label: "Email Address",
      value: socials.email,
      link: `mailto:${socials.email}`,
      icon: <FiMail />,
      accent: "text-cyanAccent border-cyanAccent/20 hover:border-cyanAccent/50 bg-cyanAccent/5"
    },
    {
      label: "LinkedIn Profile",
      value: "linkedin.com/in/abhishek-yadav",
      link: socials.linkedin,
      icon: <FiLinkedin />,
      accent: "text-indigoAccent border-indigoAccent/20 hover:border-indigoAccent/50 bg-indigoAccent/5"
    },
    {
      label: "GitHub Account",
      value: "github.com/Abhishek0745",
      link: socials.github,
      icon: <FiGithub />,
      accent: "text-purple-400 border-purple-400/20 hover:border-purple-400/50 bg-purple-400/5"
    },
    {
      label: "Developer Location",
      value: location,
      link: null,
      icon: <FiMapPin />,
      accent: "text-emerald-400 border-emerald-400/20 hover:border-emerald-400/50 bg-emerald-400/5"
    }
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] rounded-full aurora-blob-3 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full aurora-blob-1 -z-10 animate-aurora-reverse" />

      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 right-6 z-50 flex items-center space-x-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md max-w-sm ${
              toast.type === "success"
                ? "bg-slate-950/90 border-emerald-500/30 text-emerald-400 shadow-emerald-500/5"
                : "bg-slate-950/90 border-red-500/30 text-red-400 shadow-red-500/5"
            }`}
          >
            {toast.type === "success" ? <FiCheckCircle size={22} className="shrink-0" /> : <FiAlertCircle size={22} className="shrink-0" />}
            <span className="text-xs font-mono font-medium text-white">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
            Let's Collaborate
          </h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
            Contact Me
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-2">Reach Out Directly</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Recruiter looking for a full stack Java builder? Or simply want to talk code? Feel free to contact me via socials or email.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactCards.map((card, idx) => {
                const isLink = !!card.link;
                const Wrapper = isLink ? "a" : "div";
                const wrapperProps = isLink ? { href: card.link, target: "_blank", rel: "noopener noreferrer" } : {};

                return (
                  <Wrapper
                    key={idx}
                    {...wrapperProps}
                    className={`glass-panel p-5 rounded-2xl flex items-center space-x-4 border transition-all duration-300 ${
                      isLink ? "hover:-translate-y-1 hover:bg-white/10" : ""
                    }`}
                  >
                    <div className={`p-3 rounded-xl border ${card.accent}`}>
                      {card.icon}
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider block">
                        {card.label}
                      </span>
                      <span className="text-xs font-bold text-white font-mono break-all leading-tight block">
                        {card.value}
                      </span>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyanAccent/5 rounded-full filter blur-2xl pointer-events-none" />

              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs font-mono text-white focus:outline-none focus:border-cyanAccent/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all ${
                        errors.name ? "border-red-500/50" : "border-white/10"
                      }`}
                      placeholder="Your Name"
                    />
                    {errors.name && <span className="text-[10px] font-mono text-red-400 mt-1 block">{errors.name}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs font-mono text-white focus:outline-none focus:border-cyanAccent/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all ${
                        errors.email ? "border-red-500/50" : "border-white/10"
                      }`}
                      placeholder="name@example.com"
                    />
                    {errors.email && <span className="text-[10px] font-mono text-red-400 mt-1 block">{errors.email}</span>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs font-mono text-white focus:outline-none focus:border-cyanAccent/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all ${
                      errors.subject ? "border-red-500/50" : "border-white/10"
                    }`}
                    placeholder="Interview / Collaboration Offer"
                  />
                  {errors.subject && <span className="text-[10px] font-mono text-red-400 mt-1 block">{errors.subject}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs font-mono text-white focus:outline-none focus:border-cyanAccent/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all ${
                      errors.message ? "border-red-500/50" : "border-white/10"
                    }`}
                    placeholder="Details about your opportunity or question..."
                  />
                  {errors.message && <span className="text-[10px] font-mono text-red-400 mt-1 block">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center py-3.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] disabled:opacity-50 transition-all duration-300 transform active:scale-95"
                >
                  <FiSend className="mr-2" size={14} />
                  {isSubmitting ? "TRANSMITTING MESSAGE..." : "TRANSMIT MESSAGE"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;