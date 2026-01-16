"use client"; 

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Sobre", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projetos", href: "#projects" },
  { name: "Contato", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <nav className="flex justify-between items-center max-w-5xl mx-auto p-4">
        <Link href="/" className="font-bold text-xl text-white hover:text-cyan-400 transition">
          Felipe<span className="text-cyan-400">.dev</span>
        </Link>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                href={link.href} 
                className="text-slate-300 hover:text-cyan-400 transition font-medium"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-slate-800 overflow-hidden"
          >
            <ul className="flex flex-col p-4 space-y-4 text-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="block text-slate-300 hover:text-cyan-400 hover:bg-slate-900 py-3 rounded-lg transition"
                    onClick={() => setIsOpen(false)} 
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}