import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#050511] pt-16 pb-12 px-6 border-t border-white/5 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Brand and Copyright Left Side */}
        <div className="flex flex-col gap-2">
          <div className="text-2xl font-black tracking-tighter">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              JackHub
            </span>
          </div>
          <p className="text-gray-500 text-sm font-medium">
            © 2026 JackHub. All rights reserved.
          </p>
        </div>

        {/* Navigation Links Right Side */}
        <div className="flex items-center gap-8">
          <a
            href="https://discord.gg/d2cGPUk5"
            className="text-gray-400 hover:text-white text-sm font-semibold transition-colors duration-200"
          >
            Discord
          </a>
          <a
            href="/terms"
            className="text-gray-400 hover:text-white text-sm font-semibold transition-colors duration-200"
          >
            Terms
          </a>
          <a
            href="/privacy"
            className="text-gray-400 hover:text-white text-sm font-semibold transition-colors duration-200"
          >
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;