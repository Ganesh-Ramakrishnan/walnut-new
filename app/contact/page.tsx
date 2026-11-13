"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Lock,
  Plus,
  Minus,
  ArrowRight,
  ExternalLink,
  Phone,
  Building2,
  Briefcase,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Custom SVG Icons for Discord, LinkedIn, Instagram
function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

const FAQS = [
  {
    question: "How quickly will I hear back?",
    answer:
      "We respond to all inquiries within 24 hours on business days. For urgent matters, reach out on Discord for faster support.",
  },
  {
    question: "Can I get a live demo?",
    answer:
      "Yes! You can instantly book a personalized live walkthrough of WalnutAI with our team via Calendly (calendly.com/ankita-d-simplify3x/30min), or fill out the form above.",
  },
  {
    question: "Do you offer free trials?",
    answer:
      "Yes, we offer a free trial so you can experience WalnutAI before committing. No credit card required to get started.",
  },
  {
    question: "I'm interested in Enterprise. Who do I talk to?",
    answer:
      "Fill out the form and mention Enterprise in your message. Our solutions team will reach out to discuss your specific requirements, security needs, and pricing.",
  },
  {
    question: "Where can I find documentation?",
    answer:
      "Visit docs.walnutai.ai for comprehensive guides, API references, and tutorials to get started with WalnutAI.",
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-border/70 py-4 transition-colors">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left focus:outline-hidden py-1"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-foreground text-sm sm:text-base pr-4">
          {question}
        </span>
        <div className="h-7 w-7 rounded-full bg-muted/60 flex items-center justify-center shrink-0 text-muted-foreground">
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </div>
      </button>
      <div
        className={cn(
          "grid transition-all duration-200 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-muted-foreground text-sm leading-relaxed pb-2">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const channelCards = [
    {
      title: "Email",
      action: "Email the team",
      value: "contact@walnutai.ai",
      href: "mailto:contact@walnutai.ai",
      icon: Mail,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-500/10",
      isExternal: false,
    },
    {
      title: "Discord",
      action: "Join the server",
      value: "Chat with the team and community",
      href: "https://discord.com/invite/qCZ542wkqX",
      icon: DiscordIcon,
      iconColor: "text-indigo-500",
      bgColor: "bg-indigo-500/10",
      isExternal: true,
    },
    {
      title: "LinkedIn",
      action: "Follow WalnutAI",
      value: "Stay updated with our latest news",
      href: "https://www.linkedin.com/company/wal-nut/",
      icon: LinkedInIcon,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
      isExternal: true,
    },
    {
      title: "Instagram",
      action: "Follow the build",
      value: "Behind the scenes and product updates",
      href: "https://www.instagram.com/meet_walnutai.ai/",
      icon: InstagramIcon,
      iconColor: "text-pink-500",
      bgColor: "bg-pink-500/10",
      isExternal: true,
    },
    {
      title: "Location",
      action: "Open in Maps",
      value: "Bhartiya City, Bengaluru 560064",
      href: "https://www.google.com/maps/search/?api=1&query=Ground%20Floor%2C%20BCIT%2C%20Bhartiya%20City%2C%20RK%20Hegde%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560064",
      icon: MapPin,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      isExternal: true,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO / HEADER SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Get in Touch
          </Badge>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Let&apos;s Build Something Together
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed pt-1">
            Whether you want a demo, have questions about pricing, or need enterprise support — we&apos;re here to help.
          </p>
        </div>
      </section>

      {/* --- QUICK CONTACT CHANNEL CARDS --- */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {channelCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.isExternal ? "_blank" : undefined}
                  rel={card.isExternal ? "noopener noreferrer" : undefined}
                  className="group rounded-2xl border border-border/70 bg-card/60 p-5 hover:border-orange-500/50 hover:bg-card transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`h-10 w-10 rounded-xl ${card.bgColor} ${card.iconColor} flex items-center justify-center`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-orange-500 inline-flex items-center gap-1 transition-colors">
                        {card.action}
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                        {card.title}
                      </div>
                      <div className="text-sm font-semibold text-foreground group-hover:text-orange-500 transition-colors line-clamp-2 mt-0.5">
                        {card.value}
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- MAIN CONTACT SECTION (SPLIT DETAILS + FORM) --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Pitch, Guarantees & Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold">
                  <Clock className="h-3.5 w-3.5" />
                  Replies in 24h
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Contact Us
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Tell us what you are shipping and we will come back with a plan — usually the same working day.
                </p>
              </div>

              {/* Pitch Points */}
              <div className="rounded-2xl border border-border/70 bg-card/40 p-6 space-y-4">
                <div className="font-semibold text-foreground text-sm uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-orange-500" />
                  Talk to the team building it
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Start free. Upgrade when WalnutAI starts saving you real release risk.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90 font-medium">
                      A live walkthrough on your codebase
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90 font-medium">
                      Pricing and enterprise options
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90 font-medium">
                      No credit card to get started
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Reach Contacts */}
              <div className="space-y-3 text-sm">
                <a
                  href="https://calendly.com/ankita-d-simplify3x/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-orange-500/40 bg-orange-500/10 hover:bg-orange-500/15 text-foreground transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      30m
                    </div>
                    <div>
                      <div className="font-semibold text-foreground group-hover:text-orange-500 transition-colors">
                        Book a Live Demo
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Schedule a 30-min walkthrough via Calendly
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-orange-500 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="mailto:contact@walnutai.ai"
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-border/60 bg-card/40 hover:border-orange-500/40 text-foreground transition-colors group"
                >
                  <Mail className="h-4 w-4 text-orange-500 shrink-0" />
                  <span className="font-medium group-hover:text-orange-500 transition-colors">
                    contact@walnutai.ai
                  </span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Ground%20Floor%2C%20BCIT%2C%20Bhartiya%20City%2C%20RK%20Hegde%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560064"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-border/60 bg-card/40 hover:border-orange-500/40 text-foreground transition-colors group"
                >
                  <MapPin className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Ground Floor, BCIT, Bhartiya City, RK Hegde Nagar, Bengaluru, Karnataka 560064
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xl relative">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      Thank you for reaching out. We have received your message and will get back to you within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="mt-4"
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name" className="text-xs font-semibold text-foreground/90">
                          Name <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <Input
                            id="contact-name"
                            required
                            placeholder="Ada Lovelace"
                            className="pl-9 text-sm"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email" className="text-xs font-semibold text-foreground/90">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <Input
                            id="contact-email"
                            type="email"
                            required
                            placeholder="ada@company.com"
                            className="pl-9 text-sm"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone" className="text-xs font-semibold text-foreground/90">
                          Phone No
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <Input
                            id="contact-phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            className="pl-9 text-sm"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Organization */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-org" className="text-xs font-semibold text-foreground/90">
                          Organization
                        </Label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <Input
                            id="contact-org"
                            placeholder="Acme Corp"
                            className="pl-9 text-sm"
                            value={formData.organization}
                            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Role */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-role" className="text-xs font-semibold text-foreground/90">
                          Role
                        </Label>
                        <div className="relative">
                          <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <Input
                            id="contact-role"
                            placeholder="Head of QA / Eng"
                            className="pl-9 text-sm"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message" className="text-xs font-semibold text-foreground/90">
                        Message <span className="text-destructive">*</span>
                      </Label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Tell us what you are shipping, team size, current test stack, or what you'd like to see in a demo..."
                        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    {/* Submit Bar with Privacy Assurance */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Lock className="h-3.5 w-3.5 text-orange-500" />
                        <span>We never share your details.</span>
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-md shadow-orange-500/20 px-8"
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Send message
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FREQUENTLY ASKED QUESTIONS SECTION --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Quick answers to common questions about WalnutAI, trials, demos, and enterprise.
            </p>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card/50 p-6 sm:p-8 divide-y divide-border/60">
            {FAQS.map((faq) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
