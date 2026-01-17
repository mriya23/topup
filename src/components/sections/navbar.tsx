"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, User, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, [supabase.auth]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setShowDropdown(false);
    window.location.href = "/";
  };

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "TOP UP", href: "/top-up" },
    { label: "GAMES", href: "/games" },
    { label: "RIWAYAT", href: "/history" },
    { label: "PROMO", href: "/promo" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 flex justify-center ${
          scrolled ? "translate-y-2" : "translate-y-0"
        }`}
      >
          <div className="w-fit">
            {/* Desktop Navigation */}
            <div className="hidden md:flex h-[64px] bg-white/95 backdrop-blur-xl rounded-full items-center px-2 shadow-[0_18px_28px_rgba(0,0,0,0.25),0_7px_12px_rgba(0,0,0,0.14)] border-[5px] border-[#0f0f12] gap-1">
              <Link className="flex-shrink-0 ml-1" href="/">
                <div className="w-[46px] h-[46px] rounded-full bg-[#0f0f12] flex items-center justify-center shadow-[0_10px_18px_rgba(0,0,0,0.25),0_3px_6px_rgba(0,0,0,0.16)] border-[5px] border-[#0f0f12] overflow-hidden">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d347745-0b12-4006-9c57-597081c2d425-jackhub-dev/assets/icons/GHubLogo-1.png"
                    alt="JackHub Logo"
                    width={46}
                    height={46}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>

            <div className="flex items-center gap-1 px-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveTab(item.label)}
                  className={`
                    px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 relative active:scale-95
                    ${
                      activeTab === item.label
                        ? "text-[#111218]"
                        : "text-[#111218]/80 hover:text-[#111218]"
                    }
                  `}
                >
                  {item.label}
                  {activeTab === item.label && (
                    <span className="absolute left-3 right-3 bottom-0.5 h-0.5 rounded-full bg-[#0f0f12]"></span>
                  )}
                </a>
              ))}
            </div>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="h-[42px] min-w-[42px] px-3 rounded-full flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0f0f12] cursor-pointer transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.99] shadow-lg shadow-black/20"
                >
                  <User size={18} />
                  <span className="max-w-[120px] truncate hidden lg:block">
                    {user.email?.split("@")[0]}
                  </span>
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                    >
                      <LogOut size={16} />
                      Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <Link
                  className="h-[42px] min-w-[110px] px-6 rounded-full flex items-center justify-center text-sm font-semibold text-white bg-[#0f0f12] cursor-pointer transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.99] shadow-lg shadow-black/20"
                  href="/auth/login"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Navigation Bar */}
            <div className="md:hidden flex items-center justify-between w-[calc(100vw-48px)] max-w-md">
              <Link className="flex-shrink-0" href="/">
                <div className="w-12 h-12 rounded-full bg-[#0f0f12] flex items-center justify-center shadow-lg border-4 border-[#0f0f12] overflow-hidden">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d347745-0b12-4006-9c57-597081c2d425-jackhub-dev/assets/icons/GHubLogo-1.png"
                    alt="JackHub"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="z-50 relative w-12 h-12 flex items-center justify-center bg-white border-4 border-[#0f0f12] rounded-full shadow-lg active:scale-95 transition-all"
            >
              <span className="text-lg text-[#0c0c10] font-bold">
                {isOpen ? <X size={20} /> : "☰"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`
          fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-6 transition-all duration-500 md:hidden
          ${
            isOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-10 pointer-events-none"
          }
        `}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            className={`text-2xl font-bold tracking-tight transition-colors ${
              activeTab === item.label
                ? "text-purple-600"
                : "text-[#111218] hover:text-purple-600"
            }`}
            href={item.href}
            onClick={() => {
              setActiveTab(item.label);
              setIsOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
        <div className="w-16 h-px bg-[#0f0f12]/10 my-2"></div>
        {user ? (
          <>
            <p className="text-sm text-gray-500">{user.email}</p>
            <button
              onClick={handleSignOut}
              className="px-8 py-3 rounded-full bg-red-600 text-white font-bold shadow-lg active:scale-95 transition-transform flex items-center gap-2"
            >
              <LogOut size={18} />
              Keluar
            </button>
          </>
        ) : (
          <Link
            className="px-8 py-3 rounded-full bg-[#0f0f12] text-white font-bold shadow-lg active:scale-95 transition-transform"
            href="/auth/login"
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </Link>
        )}
      </div>
    </>
  );
};

export default Navbar;
