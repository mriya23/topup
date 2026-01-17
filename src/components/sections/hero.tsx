import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Hero Section Component
 * 
 * Cloned based on design instructions:
 * - Large, glowing gradient headline "JackHub"
 * - Centered layout
 * - Subtext: "The most trusted game top-up platform for your favorite titles. Instant processing, secure payments, and 24/7 delivery."
 * - CTA buttons: "Top Up Now" and "View Games"
 * 
 * Theme: Dark
 */

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex flex-col items-center text-center z-10">
      {/* Visual background effects are handled globally via globals.css but 
          we can ensure local contrast here if needed. */}
      
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Main Heading with Gradient and Glow */}
        <h1 className="text-6xl md:text-[6rem] font-black mb-6 tracking-tighter leading-[1.2] relative py-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-[#e9d5ff] to-[#9ca3af] drop-shadow-[0_0_30px_rgba(168,85,247,0.6)]">
            JackHub
          </span>
        </h1>

        {/* Subtext Paragraph */}
        <p className="text-[#9ca3af] max-w-2xl text-lg md:text-[1.125rem] mb-10 leading-relaxed font-normal">
          The most trusted game top-up platform for your favorite titles.{" "}
          <span className="text-[#a855f7] font-semibold text-glow">
            Instant processing
          </span>
          , secure payments, and 24/7 delivery.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto z-10 transition-all">
          {/* Primary CTA: Top Up Now */}
          <Link
            href="/top-up"
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-xl text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transition-all transform hover:-translate-y-1 overflow-hidden"
          >
            {/* Shimmer effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite] pointer-events-none"></div>
            
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes shimmer {
                100% { transform: translateX(100%); }
              }
            `}} />

            <span className="relative flex items-center justify-center gap-2">
              Top Up Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Secondary CTA: View Games */}
          <Link
            href="/games"
            className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl text-lg hover:bg-white/10 hover:border-[#a855f7]/50 transition-all backdrop-blur-md transform hover:-translate-y-1 flex items-center justify-center"
          >
            View Games
          </Link>
        </div>
      </div>

      {/* Background Decorative Element (Subtle Radial) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#a855f7]/10 blur-[120px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
    </section>
  );
};

export default HeroSection;