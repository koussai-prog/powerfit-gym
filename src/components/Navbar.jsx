import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";
import Container from "./Container";
import Button from "./Button";
import Logo from "./Logo";

const links = [
  { label: "Home", href: "home" },
  { label: "Programs", href: "programs" },
  { label: "Features", href: "features" },
  { label: "Trainers", href: "trainers" },
  { label: "Pricing", href: "pricing" },
  { label: "FAQ", href: "faq" },
  { label: "Contact", href: "contact" },
];
function Navbar({ onJoinClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/80 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">

        <Logo />

        {/* Desktop */}

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.label}>
               <Link
  to={link.href}
spy={true}
activeClass="text-[var(--color-primary)]"
  smooth
  duration={500}
  offset={-80}
  className="cursor-pointer font-medium transition hover:text-[var(--color-primary)]"
>
  {link.label}
</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button onClick={onJoinClick}>
            Join Now</Button>
        </div>

        {/* Mobile Button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </Container>

      {/* Mobile Menu */}

      {isOpen && (
        <nav className="border-t border-[var(--color-border)] bg-white lg:hidden">
          <ul className="flex flex-col p-6">

            {links.map((link) => (
              <li key={link.label}>
   <Link
  to={link.href}
  spy={true}
  smooth
  duration={500}
  offset={-80}
  activeClass="text-[var(--color-primary)]"
  onClick={() => setIsOpen(false)}
  className="block cursor-pointer py-3 transition hover:text-[var(--color-primary)]"
>
  {link.label}
</Link>
              </li>
            ))}

            <div className="mt-4">
              <Button className="w-full"
               onClick={() => {
    setIsOpen(false);
    onJoinClick();
  }}>
                Join Now
              </Button>
            </div>

          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;