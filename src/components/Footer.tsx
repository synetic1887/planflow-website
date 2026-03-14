"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-planflow-darker py-16 border-t border-zinc-800/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center">
          {/* Logo Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-full bg-planflow-yellow/10 p-10 border border-planflow-yellow/20 hover:bg-planflow-yellow/15 hover:border-planflow-yellow/30 transition-all"
          >
            <span className="text-3xl font-bold text-white">
              Plan<span className="text-planflow-yellow">Flow</span>
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-2 text-center"
          >
            <p className="text-xs text-zinc-500 tracking-[0.25em] uppercase">
              Methode & Gewinnoptimierung
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 mt-6 flex flex-wrap justify-center gap-6"
          >
            {[
              { label: "Startseite", href: "#hero" },
              { label: "Leistungen", href: "#leistungen" },
              { label: "Methode", href: "#methode" },
              { label: "Über Uns", href: "#ueber-uns" },
              { label: "Kontakt", href: "#kontakt" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-planflow-yellow transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8 flex space-x-3"
          >
            <Button variant="outline" size="icon" aria-label="Facebook">
              <Facebook className="h-4 w-4" />
              <span className="sr-only">Facebook</span>
            </Button>
            <Button variant="outline" size="icon" aria-label="Twitter">
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </Button>
            <Button variant="outline" size="icon" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
              <span className="sr-only">Instagram</span>
            </Button>
            <Button variant="outline" size="icon" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-10 w-full max-w-md"
          >
            <p className="text-center text-sm text-zinc-400 mb-3">
              Newsletter — Erhalten Sie Lean-Tipps & Branchentrends
            </p>
            <form
              className="flex space-x-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex-grow">
                <Label htmlFor="footer-email" className="sr-only">
                  E-Mail
                </Label>
                <Input
                  id="footer-email"
                  placeholder="Ihre E-Mail-Adresse"
                  type="email"
                />
              </div>
              <Button type="submit">Anmelden</Button>
            </form>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-6 flex flex-wrap justify-center gap-6"
          >
            {["Impressum", "Datenschutz", "AGB"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-zinc-600 hover:text-planflow-yellow transition-colors"
              >
                {link}
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-zinc-600">
              &copy; {new Date().getFullYear()} PlanFlow. Alle Rechte
              vorbehalten.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
