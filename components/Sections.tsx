"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Copy,
  FileDown,
  Fingerprint,
  Github,
  Linkedin,
  Mail,
  PenLine,
  Radar,
  Repeat,
  ShieldCheck,
  Sparkles,
  Waves
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Real-Time Humanization",
    copy: "The output refreshes as the input changes, so the writing evolves with the user instead of waiting on a form submit."
  },
  {
    icon: Radar,
    title: "AI Pattern Detection",
    copy: "HumanWor looks for repeated sentence shapes, mechanical transitions, passive phrasing, and overly polished AI rhythms."
  },
  {
    icon: PenLine,
    title: "Natural Tone Enhancement",
    copy: "Stiff phrasing becomes cleaner, warmer, and easier to read while the original point stays intact."
  },
  {
    icon: BrainCircuit,
    title: "Smart Rewriting Engine",
    copy: "The engine rewrites from structure and context rather than pulling from category templates or preset modes."
  },
  {
    icon: ShieldCheck,
    title: "Context Preservation",
    copy: "Facts, names, claims, and the basic intent of the text are kept in place while the flow becomes more human."
  },
  {
    icon: Waves,
    title: "Human Flow Optimization",
    copy: "Long sentences are eased apart, repeated openings shift, and transitions become less robotic."
  },
  {
    icon: Copy,
    title: "One Click Copy",
    copy: "Copy the humanized version instantly when it is ready."
  },
  {
    icon: Repeat,
    title: "Unlimited Free Usage",
    copy: "No login, no signup, no plans, no fake walls."
  }
];

const process = [
  {
    title: "Analyze",
    copy: "HumanWor reads sentence length, repetition, phrasing, transitions, passive voice, and density."
  },
  {
    title: "Rewrite",
    copy: "The engine breaks rigid AI structure, softens formal wording, and adds more natural rhythm."
  },
  {
    title: "Stream",
    copy: "The humanized answer appears live, with signals for readability and detected AI patterns."
  }
];

const contacts = [
  {
    icon: Mail,
    title: "Email",
    copy: "srivastavaakshat1909@gmail.com",
    href: "mailto:srivastavaakshat1909@gmail.com"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    copy: "Akshat Srivastava",
    href: "https://www.linkedin.com/in/akshat-srivastava-300455308"
  },
  {
    icon: Github,
    title: "GitHub",
    copy: "Akshat19G",
    href: "https://github.com/Akshat19G"
  },
  {
    icon: FileDown,
    title: "Portfolio",
    copy: "akshat-srivastava19.vercel.app",
    href: "https://akshat-srivastava19.vercel.app"
  }
];

const cardMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55 }
};

export function FeaturesSection() {
  return (
    <section className="section" id="features">
      <p className="section-kicker">Features</p>
      <h2 className="section-title">Built for real rewriting, not dropdown theater.</h2>
      <p className="section-copy">
        HumanWor accepts any AI-generated text and reacts to the words on the page. No preset category,
        no fake mode switch, no template pretending to be intelligence.
      </p>
      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              className="feature-card glass"
              key={feature.title}
              {...cardMotion}
              transition={{ duration: 0.55, delay: index * 0.035 }}
            >
              <Icon color="#ff4545" size={24} />
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section" id="how-it-works">
      <p className="section-kicker">How it works</p>
      <h2 className="section-title">A direct path from robotic to readable.</h2>
      <div className="process-grid">
        {process.map((step, index) => (
          <motion.article
            className="process-step glass"
            key={step.title}
            {...cardMotion}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <div className="process-index">0{index + 1}</div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function DeveloperSection() {
  return (
    <section className="section developer-band" id="developer">
      <p className="section-kicker">Developer</p>
      <h2 className="section-title">Built By Akshat Srivastava</h2>
      <p className="section-copy">AI Engineer and Builder focused on creating useful AI products.</p>
      <div className="contact-grid">
        {contacts.map((contact, index) => {
          const Icon = contact.icon;
          return (
            <motion.a
              className="contact-card glass"
              href={contact.href}
              key={contact.title}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
              {...cardMotion}
              transition={{ duration: 0.55, delay: index * 0.04 }}
            >
              <Icon color="#ff4545" size={24} />
              <h3>{contact.title}</h3>
              <p>{contact.copy}</p>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
