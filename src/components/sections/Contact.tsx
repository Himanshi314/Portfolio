import React from "react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import Button from "../ui/Button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
];

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <div className="max-w-2xl">
        <SectionHeading
          label="Contact"
          title="Let's build something."
        />

        <RevealOnScroll>
          <p className="text-slate-500 text-lg leading-relaxed mb-10 -mt-12">
            I'm always interested in talking about ML systems, product ideas, or
            collaboration opportunities. Don't be a stranger.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="flex items-center gap-4 mb-16">
            <Button href="mailto:hello@himanshipal.com">
              <Mail size={15} />
              Say hello
            </Button>
            <div className="flex items-center gap-5 ml-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-slate-300 transition-colors duration-200"
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Footer */}
        <RevealOnScroll delay={0.2}>
          <div className="pt-8 border-t border-white/[0.04]">
            <p className="text-[11px] text-slate-700 tracking-wide">
              Designed & built by Himanshi Pal · {new Date().getFullYear()}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Contact;
