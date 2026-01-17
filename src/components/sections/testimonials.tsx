import React from 'react';

const testimonials = [
  {
    name: "Andi R.",
    avatar: "🎮",
    verified: true,
    rating: 5,
    time: "2h ago",
    content: "Top up Mobile Legends di JackHub super cepat! Diamonds langsung masuk dalam hitungan detik. Recommended banget!"
  },
  {
    name: "Budi S.",
    avatar: "😎",
    verified: true,
    rating: 5,
    time: "1d ago",
    content: "Harga paling murah dibanding kompetitor. Udah berkali-kali top up Free Fire di sini, gak pernah kecewa!"
  },
  {
    name: "Citra W.",
    avatar: "💎",
    verified: true,
    rating: 5,
    time: "3d ago",
    content: "Proses pembayarannya gampang banget, bisa pakai QRIS, OVO, GoPay. Diamond Genshin Impact langsung masuk!"
  },
  {
    name: "Dimas P.",
    avatar: "🔥",
    verified: false,
    rating: 4,
    time: "1w ago",
    content: "UI-nya keren dan gampang dipake. Semoga nanti ada lebih banyak promo ya! Keep it up JackHub!"
  },
  {
    name: "Eka F.",
    avatar: "⚡",
    verified: true,
    rating: 5,
    time: "1w ago",
    content: "Customer service-nya responsif banget. Ada kendala langsung dibantu sampai selesai. Top markotop!"
  },
  {
    name: "Fajar H.",
    avatar: "🎯",
    verified: false,
    rating: 5,
    time: "2w ago",
    content: "Pertama kali top up PUBG Mobile di sini, langsung jadi langganan. Harga bersaing, proses cepat!"
  },
  {
    name: "Gita M.",
    avatar: "👑",
    verified: true,
    rating: 5,
    time: "1d ago",
    content: "Suka banget sama JackHub! Pilihan game lengkap, bayarnya gampang, diamond langsung masuk. 10/10!"
  },
  {
    name: "Hendra K.",
    avatar: "🚀",
    verified: true,
    rating: 5,
    time: "2d ago",
    content: "Top up Valorant VP di JackHub paling praktis. Gak perlu ribet, tinggal masukin ID langsung jadi!"
  },
  {
    name: "Indra Y.",
    avatar: "💯",
    verified: false,
    rating: 5,
    time: "3d ago",
    content: "Website-nya ringan, gak lemot. Transaksi aman dan terpercaya. Bakal rekomendasiin ke temen-temen!"
  },
  {
    name: "Joko W.",
    avatar: "🏆",
    verified: true,
    rating: 5,
    time: "1mo ago",
    content: "Udah setahun lebih jadi pelanggan JackHub. Gak pernah ada masalah, selalu lancar jaya!"
  }
];

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="glass-card p-6 rounded-2xl w-[350px] h-[220px] shrink-0 border border-white/5 bg-white/[0.03] backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between">
    <div>
      <div className="flex items-center gap-4 mb-4">
        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-xl border border-white/10 shrink-0">
          {testimonial.avatar}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-white text-sm flex items-center gap-1 truncate">
            {testimonial.name}
            {testimonial.verified && (
              <span className="text-blue-400 text-[10px] bg-blue-500/10 border border-blue-500/30 px-1.5 rounded-full shrink-0 flex items-center justify-center">
                ✓
              </span>
            )}
          </h3>
          <div className="flex text-yellow-400 text-[10px] mt-0.5 tracking-tight">
            {"★".repeat(testimonial.rating)}
            <span className="text-gray-600 opacity-50">{"★".repeat(5 - testimonial.rating)}</span>
          </div>
        </div>
        <div className="ml-auto text-[10px] text-gray-500 shrink-0">
          {testimonial.time}
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed relative z-10 whitespace-normal line-clamp-4">
        &quot;{testimonial.content}&quot;
      </p>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-black">
      {/* Background Star Texture Simulation - matches Global CSS fixed stars */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)]"></div>
      </div>

      <div className="text-center mb-16 px-6 relative z-10">
        <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black tracking-[0.2em] mb-4 uppercase">
          COMMUNITY
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
          User <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-[0_0_30px_rgba(168,85,247,0.6)]">Testimonials</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Don&apos;t just take our word for it. Join thousands of happy users who trust JackHub for their daily grind.
        </p>
      </div>

      <div className="relative w-full overflow-hidden mb-12">
        {/* Gradient Fades for Infinite Scroll */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none"></div>

        {/* Carousel Container */}
        <div className="flex gap-6 animate-[scroll_40s_linear_infinite] hover:[animation-play-state:paused] w-max pl-6">
          {/* First Set */}
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard key={`testimonial-1-${idx}`} testimonial={testimonial} />
          ))}
          {/* Duplicated set for seamless loop */}
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard key={`testimonial-2-${idx}`} testimonial={testimonial} />
          ))}
        </div>
      </div>

      <div className="text-center">
        <a 
          href="https://discord.gg/d2cGPUk5" 
          className="text-purple-400 text-sm font-semibold hover:text-purple-300 transition-colors inline-flex items-center gap-1 group"
        >
          Join our Discord to see more reviews 
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 12px)); }
        }
      `}} />
    </section>
  );
};

export default Testimonials;