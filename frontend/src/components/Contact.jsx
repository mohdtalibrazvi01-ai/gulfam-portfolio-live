import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, MessageCircle, Mail } from "lucide-react";
import { Kicker, Reveal } from "./Shared";
import { DESIGNER } from "../data";

const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : null;

const SOCIALS = [
  { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${DESIGNER.phoneIntl}`, testid: "social-whatsapp" },
  { icon: Mail, label: "Email", href: `mailto:${DESIGNER.email}`, testid: "social-email" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", budget: "", details: "" });
  const [loading, setLoading] = useState(false);

  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.details) {
      toast.error("Please fill in your name, email and project details.");
      return;
    }
    // GitHub Pages hosts static files; without an API, open an email draft.
    // Never tell visitors a message was delivered until they actually send it.
    if (!API) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\nBudget: ${form.budget || "Not specified"}\n\nProject details:\n${form.details}`
      );
      toast.info("Your email app will open. Please send the draft to complete your enquiry.");
      window.location.href = `mailto:${DESIGNER.email}?subject=${subject}&body=${body}`;
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Thanks! Your enquiry has been sent. I'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", budget: "", details: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again or reach out on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 transition-colors";

  return (
    <section id="contact" data-testid="contact" className="relative py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-14">
        <Reveal>
          <Kicker>Get In Touch</Kicker>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4 leading-[0.95]">
            Let&apos;s build a brand<br />worth remembering.
          </h2>
          <p className="text-zinc-400 mt-6 max-w-md leading-relaxed">
            Have a project in mind? Tell me about it and I&apos;ll reply with ideas, timeline and a quote.
          </p>

          <div className="mt-10 space-y-4">
            <a data-testid="contact-phone" href={`tel:${DESIGNER.phone}`} className="block group">
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Phone</span>
              <p className="font-display text-2xl group-hover:text-orange-500 transition-colors">+91 {DESIGNER.phone}</p>
            </a>
            <a data-testid="contact-email" href={`mailto:${DESIGNER.email}`} className="block group">
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Email</span>
              <p className="font-display text-2xl group-hover:text-orange-500 transition-colors break-all">{DESIGNER.email}</p>
            </a>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                data-testid={s.testid}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 glass hover:border-orange-500 hover:text-orange-500 px-4 py-2.5 rounded-full text-sm transition-colors"
              >
                <s.icon size={16} /> {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form data-testid="contact-form" onSubmit={submit} className="glass rounded-3xl p-6 md:p-9 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input data-testid="input-name" className={inputCls} placeholder="Name" value={form.name} onChange={upd("name")} />
              <input data-testid="input-email" type="email" className={inputCls} placeholder="Email" value={form.email} onChange={upd("email")} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input data-testid="input-phone" className={inputCls} placeholder="Phone" value={form.phone} onChange={upd("phone")} />
              <select data-testid="input-budget" className={inputCls} value={form.budget} onChange={upd("budget")}>
                <option value="" className="bg-[#121212]">Budget</option>
                <option value="<25k" className="bg-[#121212]">Under ₹25,000</option>
                <option value="25k-1L" className="bg-[#121212]">₹25,000 – ₹1,00,000</option>
                <option value="1L-5L" className="bg-[#121212]">₹1,00,000 – ₹5,00,000</option>
                <option value=">5L" className="bg-[#121212]">₹5,00,000+</option>
              </select>
            </div>
            <textarea data-testid="input-details" rows={5} className={inputCls + " resize-none"} placeholder="Tell me about your project..." value={form.details} onChange={upd("details")} />
            <button
              data-testid="contact-submit"
              type="submit"
              disabled={loading}
              className="group w-full inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-black font-medium px-7 py-4 rounded-xl transition-colors"
            >
              {loading ? "Sending..." : "Submit Enquiry"}
              <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
