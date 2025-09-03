import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      alert(`Section “${id}” is not on the page yet.`);
    }
    setOpen(false);
  };

  const NavItem = ({ label, target }) => (
    <button
      onClick={() => scrollTo(target)}
      className="px-3 py-2 rounded-full hover:bg-black/5 transition text-sm font-medium"
    >
      {label}
    </button>
  );

  return (
    <header className="w-full bg-white border-b border-black/10">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Logo / Brand */}
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => scrollTo("home")}
        >
          {/* Simple logo dot — replace with your SVG if you have one */}
          <span className="inline-block h-3 w-3 rounded-full bg-yellow-400"></span>
          <span className="text-lg font-extrabold tracking-tight">
            Growth<span className="text-yellow-500">Troops</span>
          </span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-2">
          <NavItem label="Home" target="home" />
          <NavItem label="Jobs" target="roles" />
          <NavItem label="Why Us" target="why-us" />
          <NavItem label="FAQ" target="faq" />
          <NavItem label="Contact" target="contact" />
        </div>

        {/* CTA (always visible on desktop) */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollTo("cta")}
            className="px-5 py-2 rounded-full font-semibold bg-yellow-400 text-black hover:bg-yellow-500 active:scale-[0.99] transition"
          >
            Start Hiring
          </button>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-black/5"
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden border-t border-black/10 overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-96" : "max-h-0"
          }`}
      >
        <div className="px-4 py-3 flex flex-col gap-2">
          <button
            onClick={() => scrollTo("home")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-black/5"
          >
            Home
          </button>
          <button
            onClick={() => scrollTo("roles")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-black/5"
          >
            Jobs
          </button>
          <button
            onClick={() => scrollTo("why-us")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-black/5"
          >
            Why Us
          </button>
          <button
            onClick={() => scrollTo("faq")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg_black/5"
          >
            FAQ
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-black/5"
          >
            Contact
          </button>

          <button
            onClick={() => scrollTo("cta")}
            className="mt-2 px-4 py-2 rounded-full font-semibold bg-yellow-400 text-black hover:bg-yellow-500"
          >
            Start Hiring
          </button>
        </div>
      </div>
    </header>
  );
}
