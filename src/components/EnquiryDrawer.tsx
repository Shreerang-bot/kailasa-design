"use client";

import { useState, useEffect } from "react";
import { useEnquiry } from "./EnquiryContext";

export default function EnquiryDrawer() {
  const { isOpen, closeDrawer } = useEnquiry();
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  /* Close on Escape key */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeDrawer();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeDrawer]);

  /* Reset form state when drawer closes */
  useEffect(() => {
    if (!isOpen && status === "success") {
      setTimeout(() => {
        setStatus("idle");
        setFormData({ name: "", email: "", phone: "", projectType: "", message: "" });
      }, 500);
    }
  }, [isOpen, status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`drawer-backdrop ${isOpen ? "is-open" : ""}`} 
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div 
        className={`drawer-panel flex flex-col ${isOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-10 border-b border-kailasa-gold/10">
          <h2 id="drawer-title" className="font-[var(--font-cormorant)] text-3xl font-medium text-kailasa-text tracking-tight">
            Enquire
          </h2>
          <button 
            onClick={closeDrawer}
            className="p-2 text-kailasa-text-light hover:text-kailasa-gold transition-colors"
            aria-label="Close panel"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {status === "success" ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in py-20">
              <div className="w-16 h-16 rounded-full bg-kailasa-gold/10 flex items-center justify-center mb-6">
                <svg className="checkmark-svg text-kailasa-gold" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path className="checkmark-path" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-[var(--font-cormorant)] text-3xl font-medium text-kailasa-text mb-2">
                Message Sent
              </h3>
              <p className="text-kailasa-text-light text-sm font-light max-w-xs mx-auto">
                Thank you for reaching out. A member of our design team will contact you shortly.
              </p>
              <button onClick={closeDrawer} className="btn-ghost mt-8 text-[10px]">
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2 animate-fade-in">
              <p className="text-kailasa-text-light text-sm mb-10 font-light">
                Tell us about your upcoming project and how we can help bring your vision to life.
              </p>

              <div className="input-wrapper">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name"
                  className="input-elegant"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-wrapper">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address"
                  className="input-elegant"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="input-wrapper">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number (Optional)"
                  className="input-elegant"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="input-wrapper">
                <select
                  name="projectType"
                  required
                  className="select-elegant"
                  value={formData.projectType}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Project Type</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="hospitality">Hospitality</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="input-wrapper">
                <textarea
                  name="message"
                  required
                  placeholder="Tell us about your space..."
                  className="textarea-elegant"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="pt-8 pb-4">
                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="btn-solid w-full group relative overflow-hidden"
                >
                  <span className={`flex items-center justify-center transition-opacity duration-300 ${status === "loading" ? "opacity-0" : "opacity-100"}`}>
                    Submit Enquiry
                  </span>
                  {status === "loading" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="spinner" />
                    </div>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
