import { Dumbbell } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

import Container from "./Container";

const quickLinks = [
  "Home",
  "Programs",
  "Pricing",
  "Trainers",
];

const supportLinks = [
  "FAQ",
  "Contact",
  "Privacy Policy",
  "Terms & Conditions",
];

function Footer() {
  return (
    <footer
    id="footer"
     className="border-t border-[var(--color-border)] bg-white">
      <Container>
        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[var(--color-primary)] p-3 text-white">
                <Dumbbell size={22} />
              </div>

              <span className="text-2xl font-extrabold text-[var(--color-dark)]">
                PowerFit
              </span>
            </div>

            <p className="mt-6 leading-7 text-[var(--color-text-muted)]">
              Premium fitness experience with expert coaching, modern equipment,
              and a motivating community.
            </p>

            <div className="mt-8 flex gap-4">
              {[
                FaFacebookF,
                FaInstagram,
                FaXTwitter,
                FaLinkedinIn,
              ].map((Icon, index) => (
                <button
                  key={index}
                  className="rounded-xl bg-slate-100 p-3 transition hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-[var(--color-dark)]">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xl font-bold text-[var(--color-dark)]">
              Support
            </h3>

            <ul className="mt-6 space-y-4">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-[var(--color-dark)]">
              Contact
            </h3>

            <div className="mt-6 space-y-4 text-[var(--color-text-muted)]">
              <p>support@powerfit.com</p>
              <p>+1 (555) 123-4567</p>
              <p>Open Daily 06:00 - 22:00</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] py-8 text-sm text-[var(--color-text-muted)] md:flex-row">
          <p>© 2026 PowerFit. All rights reserved.</p>

          <p>Designed & Developed with React + Vite.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;