import React, { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/xoewbkvw";

function ContactPage() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-center py-16"
    >
      <div className="max-w-2xl mx-auto px-4 w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Contact Me
          </span>
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input type="hidden" name="_subject" value="New Portfolio Contact Form Submission" />
          <div>
            <label className="block font-semibold text-blue-300 mb-1">Name</label>
            <input
              name="name"
              type="text"
              placeholder="Your name"
              className="w-full bg-card/60 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
              required
            />
          </div>
          <div>
            <label className="block font-semibold text-blue-300 mb-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="your@email.com"
              className="w-full bg-card/60 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
              required
            />
          </div>
          <div>
            <label className="block font-semibold text-blue-300 mb-1">Message</label>
            <textarea
              name="message"
              placeholder="Your message..."
              rows={4}
              className="w-full bg-card/60 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-blue-500 transition shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-green-400 text-center">
              Thanks! Your message was sent. I will reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400 text-center">
              Something went wrong. Please try again, or use the links
              below.
            </p>
          )}
        </form>

        <div className="mt-8 md:mt-10 text-muted-foreground text-center">
          <p className="text-blue-300 font-semibold mb-3 md:mb-4">or connect with me:</p>
          <div className="flex justify-center items-center gap-4 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <a href="https://github.com/taylin1/React-Portfolio" target="_blank" className="hover:text-blue-400 font-semibold text-sm text-foreground/90">GitHub</a>
            </div>
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <a href="https://www.linkedin.com/in/taylin-damonze-298629234/" target="_blank" className="hover:text-blue-400 font-semibold text-sm text-foreground/90">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
