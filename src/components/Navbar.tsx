"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { UtensilsCrossed, Search, ShoppingCart, ChevronDown, User, LogOut, ShoppingBag, Heart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

const navLinks = [
  { href: "/recipes", label: "Recipe" },
  { href: "/shop", label: "Shop" },
  {
    label: "Occasion & Festivals",
    href: "#", // Fallback
    isDropdown: true,
    dropdownItems: [
      { label: "Eid Special", href: "/occasions/eid" },
      { label: "Diwali Feast", href: "/occasions/diwali" },
      { label: "Christmas", href: "/occasions/christmas" },
      { label: "Winter Comforts", href: "/occasions/winter" },
      { label: "Summer Grilling", href: "/occasions/summer" },
    ]
  },
  { href: "/blog", label: "Blog" },
  { href: "/our-story", label: "Our Story" },
];

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [region, setRegion] = useState("IN");
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();

  const toggleRegion = (newRegion: string) => {
    setRegion(newRegion);
    setIsRegionOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/95 backdrop-blur-sm border-b border-gray-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="AnyFeast Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <span className="font-semibold text-foreground text-lg">AnyFeast</span>
          </Link>

          {/* Center nav links */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = link.href !== "#" && (pathname === link.href || pathname.startsWith(`${link.href}/`));
              const isDropdownActive = link.isDropdown && link.dropdownItems?.some(item => pathname === item.href);

              return (
                <div key={link.label} className="relative group">
                  {link.isDropdown ? (
                    <button className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 focus:outline-none ${isDropdownActive ? "text-red-primary" : "text-gray-nav hover:text-foreground"}`}>
                      {link.label}
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`text-sm font-medium transition-colors ${isActive ? "text-red-primary" : "text-gray-nav hover:text-foreground"}`}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown Menu (Occasions) */}
                  {link.isDropdown && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[180px] overflow-hidden">
                        {link.dropdownItems?.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-gray-600 hover:text-red-primary hover:bg-red-50 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="relative">
              {isSearchOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white p-2 rounded-xl shadow-xl border border-gray-100 z-50 origin-top-right animate-in fade-in slide-in-from-top-2">
                  <input
                    type="text"
                    placeholder="Search recipes, ingredients..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-red-primary focus:ring-1 focus:ring-red-primary/20 transition-all"
                    autoFocus
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`p-2 transition-colors ${isSearchOpen ? "text-red-primary bg-red-50 rounded-full" : "text-foreground hover:text-red-primary"}`}
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            <Link
              href="/shop"
              className={`relative p-2 transition-colors ${pathname === '/shop' ? "text-red-primary" : "text-foreground hover:text-red-primary"}`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-primary text-[10px] font-medium text-white">
                4
              </span>
            </Link>

            {/* Region Selector */}
            <div className="relative">
              <button
                onClick={() => setIsRegionOpen(!isRegionOpen)}
                onBlur={() => setTimeout(() => setIsRegionOpen(false), 200)}
                className="flex items-center gap-1 p-2 text-foreground hover:text-red-primary transition-colors font-medium text-sm"
              >
                <span className="text-lg">{region === "IN" ? "🇮🇳" : "🇬🇧"}</span>
                <ChevronDown className="w-4 h-4 ml-0.5" />
              </button>

              {isRegionOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 overflow-hidden transform origin-top-right">
                  <button
                    onClick={() => toggleRegion("IN")}
                    className={`flex items-center gap-3 px-4 py-3 text-sm w-full hover:bg-red-50 transition-colors text-left ${region === "IN" ? "bg-red-50 text-red-600 font-bold" : "text-gray-600"
                      }`}
                  >
                    <span className="text-lg">🇮🇳</span> India
                  </button>
                  <button
                    onClick={() => toggleRegion("UK")}
                    className={`flex items-center gap-3 px-4 py-3 text-sm w-full hover:bg-red-50 transition-colors text-left ${region === "UK" ? "bg-red-50 text-red-600 font-bold" : "text-gray-600"
                      }`}
                  >
                    <span className="text-lg">🇬🇧</span> UK
                  </button>
                </div>
              )}
            </div>

            {/* Auth Section */}
            {!user ? (
              <div className="flex items-center gap-2 ml-2">
                <button
                  onClick={login}
                  className="hidden sm:block text-sm font-medium text-red-500 hover:text-red-600 px-3 py-2 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={login} // Mock sign up does same
                  className="text-sm font-medium bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 shadow-md transition-all hover:scale-105"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="relative ml-2">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
                  className="w-9 h-9 rounded-full overflow-hidden border-2 border-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </button>

                {/* User Dropdown */}
                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 transform origin-top-right transition-all">
                    <div className="px-4 py-2 border-b border-gray-50 mb-2">
                      <p className="text-sm font-bold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>

                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <Link href="/profile?tab=orders" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                      <ShoppingBag className="w-4 h-4" /> My Orders
                    </Link>
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                      <Heart className="w-4 h-4" /> Saved Recipes
                    </Link>

                    <div className="border-t border-gray-50 mt-2 pt-2">
                      <button
                        onClick={logout}
                        className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-medium"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
