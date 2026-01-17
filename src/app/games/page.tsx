import React from "react";
import Image from "next/image";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";

const games = [
  { id: 1, name: "Mobile Legends", slug: "mobile-legends", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/ml-1768641361839.jpg?width=800&height=600&resize=contain", category: "MOBA", description: "Top up Diamonds untuk hero dan skin favoritmu" },
  { id: 2, name: "Free Fire", slug: "free-fire", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/FF-1768641672306.jpg?width=800&height=600&resize=contain", category: "Battle Royale", description: "Beli Diamonds untuk karakter dan bundle eksklusif" },
  { id: 3, name: "PUBG Mobile", slug: "pubg-mobile", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/pubg-1768641361519.jpeg?width=800&height=600&resize=contain", category: "Battle Royale", description: "UC untuk skins, Royale Pass, dan item lainnya" },
  { id: 4, name: "Genshin Impact", slug: "genshin-impact", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/gensin-1768641360599.jpg?width=800&height=600&resize=contain", category: "RPG", description: "Genesis Crystals untuk Primogems dan Wishes" },
  { id: 5, name: "Valorant", slug: "valorant", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/valorant-1768641361680.jpg?width=800&height=600&resize=contain", category: "FPS", description: "VP untuk skins senjata dan Battle Pass" },
  { id: 6, name: "Honkai: Star Rail", slug: "honkai-star-rail", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/honkai-jpg-1768641361393.jpg?width=800&height=600&resize=contain", category: "RPG", description: "Oneiric Shard untuk Stellar Jade dan Passes" },
  { id: 7, name: "Call of Duty Mobile", slug: "cod-mobile", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/codm-1768641360508.jpg?width=800&height=600&resize=contain", category: "FPS", description: "CP untuk Battle Pass dan item eksklusif" },
  { id: 8, name: "League of Legends: Wild Rift", slug: "wild-rift", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/lol-1768641361603.jpg?width=800&height=600&resize=contain", category: "MOBA", description: "Wild Cores untuk champions dan skins" },
  { id: 9, name: "Clash of Clans", slug: "clash-of-clans", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/coc-1768641361207.jpg?width=800&height=600&resize=contain", category: "Strategy", description: "Gems untuk upgrade dan percepatan" },
  { id: 10, name: "Roblox", slug: "roblox", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/roblox-1768641360984.jpg?width=800&height=600&resize=contain", category: "Sandbox", description: "Robux untuk games dan avatar items" },
  { id: 11, name: "Arena of Valor", slug: "arena-of-valor", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/aov-1768641361830.jpg?width=800&height=600&resize=contain", category: "MOBA", description: "Vouchers untuk heroes dan skins" },
  { id: 12, name: "Zenless Zone Zero", slug: "zenless-zone-zero", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/zzz-1768641680850.jpg?width=800&height=600&resize=contain", category: "RPG", description: "Polychrome untuk Signals dan items" },
];

const categories = ["All", "MOBA", "Battle Royale", "RPG", "FPS", "Strategy", "Sandbox"];

export default function GamesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              Semua{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Games
              </span>
            </h1>
            <p className="text-gray-400 text-lg">
              Pilih game favoritmu dan mulai top up sekarang
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full text-sm font-semibold bg-white/5 border border-white/10 text-gray-300 hover:border-purple-500/50 hover:text-purple-400 transition-all"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <Link
                key={game.id}
                href="/top-up"
                className="group overflow-hidden bg-white/[0.03] border border-white/5 rounded-2xl hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300"
              >
<div className="relative w-full h-40 overflow-hidden">
                    <img
                      src={game.image}
                      alt={game.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute top-3 right-3 text-[10px] px-2 py-1 bg-purple-500/80 text-white rounded-full font-semibold">
                      {game.category}
                    </span>
                  </div>
                <div className="p-4">
                  <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors mb-1">
                    {game.name}
                  </h3>
                  <p className="text-sm text-gray-500">{game.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
