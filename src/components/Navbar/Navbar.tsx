import { useState, useEffect, useRef } from "react";
import * as Styled from "./Navbar.style";
import { Menu, X, Sun, Moon } from "lucide-react";
import { AnimatePresence, Variants } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about", num: "01" },
  { label: "Experience", href: "#experience", num: "02" },
  { label: "Projects", href: "#project", num: "03" },
  { label: "Contact", href: "#contact", num: "04" }
];

const menuVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.25,
      ease: "easeOut" as const,
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.2, ease: "easeIn" as const }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};


import type { PortfolioContent } from "../../content/model";

const Navbar = ({ profile }: Pick<PortfolioContent, "profile">) => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const initial = document.documentElement.dataset.theme;
    if (initial === "light" || initial === "dark") setTheme(initial);
  }, []);
  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    document.querySelector<HTMLElement>("#mobile-menu a")?.focus();
    return () => document.removeEventListener("keydown", onEscape);
  }, [isOpen]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("bk-theme", next); } catch { /* Theme remains active for this visit. */ }
  };
  const otherTheme = theme === "dark" ? "light" : "dark";

  return (
    <Styled.FixedNav>
      <Styled.Nav aria-label="Main Navigation">
        <Styled.NavBrand href="#home" aria-label={profile.name + " - Home"}>
          <span>BK</span><span className="dot">.</span>
        </Styled.NavBrand>

        {/* Desktop Menu */}
        <Styled.DesktopNavList>
          {NAV_LINKS.map(link => (
            <Styled.NavItem key={link.label}>
              <a href={link.href} data-num={link.num}>{link.label}</a>
            </Styled.NavItem>
          ))}
        </Styled.DesktopNavList>

        <Styled.NavActions>
          <Styled.ThemeToggle
            onClick={toggleTheme}
            aria-label={`Switch theme to ${otherTheme} mode`}
            title={`Switch to ${otherTheme} mode`}
          >
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </Styled.ThemeToggle>

          <Styled.NavCta href="#contact">Get in touch</Styled.NavCta>
        </Styled.NavActions>

        {/* Mobile Hamburger Button */}
        <Styled.MobileMenuButton
          ref={menuButton}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </Styled.MobileMenuButton>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <Styled.MobileNavOverlay
              id="mobile-menu"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Styled.MobileNavList>
                {NAV_LINKS.map(link => (
                  <Styled.MobileNavItem key={link.label} variants={itemVariants}>
                    <a href={link.href} onClick={closeMenu}>{link.label}</a>
                  </Styled.MobileNavItem>
                ))}
                <Styled.MobileNavItem variants={itemVariants}>
                  <a href="#contact" onClick={closeMenu} className="cta">Get in touch</a>
                </Styled.MobileNavItem>
              </Styled.MobileNavList>
            </Styled.MobileNavOverlay>
          )}
        </AnimatePresence>

      </Styled.Nav>
    </Styled.FixedNav>
  );
};

export default Navbar;