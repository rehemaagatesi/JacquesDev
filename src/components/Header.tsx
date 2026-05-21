import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import meBg from "../images/me.png";

const links = [
  { name: "home", path: "home" },
  { name: "services", path: "services" },
  { name: "resume", path: "resume" },
  { name: "work", path: "work" },
  { name: "testimonials", path: "testimonials" },
  { name: "contact", path: "contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const name = "Jacques";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.remove("light");
    } else {
      root.classList.add("light");
    }
  }, [isDark]);

  // Typing animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 10,
    },
  };

  return (
    <header className={`fixed top-0 w-full z-50 text-text-main transition-all duration-500 ${
      isScrolled 
        ? "bg-primary/80 backdrop-blur-md py-4 xl:py-6 shadow-lg border-b border-white/5" 
        : "bg-primary py-8 xl:py-12"
    }`}>
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* logo with typing animation */}
        <a href="/" className="group flex items-center gap-3">
          <img src={meBg} alt="Jacques" className="w-12 h-12 rounded-full border-2 border-accent object-cover" />
          <h1 className="text-4xl font-semibold">
            <motion.div
              style={{ display: "inline-flex" }}
              variants={container}
              initial="hidden"
              animate="visible"
            >
              {name.split("").map((letter, index) => (
                <motion.span variants={child} key={index}>
                  {letter}
                </motion.span>
              ))}
            </motion.div>
            <span className="text-accent group-hover:animate-pulse">.</span>
          </h1>
        </a>

        {/* desktop nav & hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <nav className="flex gap-8">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                smooth={true}
                spy={true}
                className="capitalize font-medium hover:text-accent transition-all cursor-pointer"
                activeClass="text-accent border-b-2 border-accent"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-1.5 rounded-full bg-secondary text-accent hover:scale-110 transition-transform cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <Link to="contact" smooth={true}>
              <button className="bg-accent text-primary px-6 py-2 rounded-full font-bold hover:bg-accent-hover transition-all cursor-pointer">
                Hire me
              </button>
            </Link>
          </div>
        </div>

        {/* mobile nav */}
        <div className="xl:hidden flex items-center gap-3">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-1.5 rounded-full bg-secondary text-accent hover:scale-110 transition-transform"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-accent hover:scale-110 transition-transform" aria-label="Toggle Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed top-0 right-0 w-[70%] h-screen bg-primary z-50 p-12 flex flex-col items-center shadow-2xl"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-accent hover:scale-110 transition-transform"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <nav className="flex flex-col gap-8 items-center mt-20">
              {links.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  smooth={true}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl capitalize hover:text-accent transition-all cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="contact" smooth={true} onClick={() => setIsOpen(false)}>
                <button className="bg-accent text-primary px-8 py-3 rounded-full font-bold mt-4 shadow-lg shadow-accent/20">
                  Hire me
                </button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
