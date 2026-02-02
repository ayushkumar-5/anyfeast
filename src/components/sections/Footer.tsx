"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Truck, ShieldCheck, BadgeDollarSign } from "lucide-react";

const trustItems = [
  { Icon: BadgeDollarSign, label: "Cash On Delivery" },
  { Icon: ShieldCheck, label: "100% Secure Payments" },
  { Icon: Truck, label: "Free Delivery on First Order" },
];

const shopLinks = [
  { href: "#explore", label: "Explore Recipe" },
  { href: "#story", label: "Our Story" },
  { href: "#blog", label: "Blog" },
  { href: "#support", label: "Support" },
];

const companyLinks = [
  { href: "#story", label: "Our Story" },
  { href: "#contact", label: "Contact Us" },
  { href: "#company", label: "Company" },
];

const legalLinks = [
  { href: "#terms", label: "Terms & Conditions" },
  { href: "#cancellation", label: "Cancellation & Refund Policy" },
  { href: "#shipping", label: "Shipping Policy" },
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#ai", label: "AI Policy" },
];

const socialIcons = [
  { Icon: Facebook, href: "#facebook", label: "Facebook" },
  { Icon: Instagram, href: "#instagram", label: "Instagram" },
  { Icon: Twitter, href: "#twitter", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-border">
      {/* Top Trust Bar */}
      <div className="border-b border-gray-border bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {trustItems.map(({ Icon, label }) => (
              <div key={label} className="flex items-center justify-center gap-3">
                <Icon className="w-6 h-6 text-red-primary" />
                <span className="font-semibold text-foreground text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-bold text-red-primary text-xl">AnyFeast</h3>
            <p className="text-foreground text-sm leading-relaxed">
              World flavours delivered, kitchen convenience guaranteed. Team up with our vendors and partners to bring global recipes to life, right at home.
            </p>
            <div className="flex gap-4">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-yellow-primary hover:opacity-80 transition-opacity"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="space-y-4">
            <h3 className="font-bold text-red-primary text-lg">Shop</h3>
            <ul className="space-y-2">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground text-sm hover:text-red-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-4">
            <h3 className="font-bold text-red-primary text-lg">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground text-sm hover:text-red-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="space-y-4">
            <h3 className="font-bold text-red-primary text-lg">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground text-sm hover:text-red-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="space-y-4">
            <h3 className="font-bold text-red-primary text-lg">
              Get personalised meal ideas made just for you🧑‍🍳
            </h3>
            <form
              className="flex flex-col sm:flex-row rounded-2xl sm:rounded-full overflow-hidden border border-gray-border bg-gray-input focus-within:ring-2 focus-within:ring-red-primary/20"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email"
                className="flex-1 min-w-0 px-4 py-3 bg-transparent text-foreground placeholder:text-gray-nav outline-none text-sm"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="shrink-0 px-6 py-3 bg-red-primary text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-border space-y-4">
          {/* Fine Print */}
          <p className="text-gray-nav text-xs text-center max-w-4xl mx-auto leading-relaxed">
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy, and Content Policies. All trademarks are properties of their respective owners.
          </p>

          {/* Copyright */}
          <p className="text-foreground text-xs sm:text-sm text-center">
            © 2026 AnyFeast™. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
