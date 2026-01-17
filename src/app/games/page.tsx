import React from "react";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";

const games = [
  { id: 1, name: "Mobile Legends", slug: "mobile-legends", icon: "🎮", category: "MOBA", description: "Top up Diamonds untuk hero dan skin favoritmu" },
  { id: 2, name: "Free Fire", slug: "free-fire", icon: "🔥", category: "Battle Royale", description: "Beli Diamonds untuk karakter dan bundle eksklusif" },
  { id: 3, name: "PUBG Mobile", slug: "pubg-mobile", icon: "🎯", category: "Battle Royale", description: "UC untuk skins, Royale Pass, dan item lainnya" },
  { id: 4, name: "Genshin Impact", slug: "genshin-impact", icon: "⚔️", category: "RPG", description: "Genesis Crystals untuk Primogems dan Wishes" },
  { id: 5, name: "Valorant", slug: "valorant", icon: "🎪", category: "FPS", description: "VP untuk skins senjata dan Battle Pass" },
  { id: 6, name: "Honkai: Star Rail", slug: "honkai-star-rail", icon: "🌟", category: "RPG", description: "Oneiric Shard untuk Stellar Jade dan Passes" },
  { id: 7, name: "Call of Duty Mobile", slug: "cod-mobile", icon: "🔫", category: "FPS", description: "CP untuk Battle Pass dan item eksklusif" },
  { id: 8, name: "League of Legends: Wild Rift", slug: "wild-rift", icon: "⚡", category: "MOBA", description: "Wild Cores untuk champions dan skins" },
  { id: 9, name: "Clash of Clans", slug: "clash-of-clans", icon: "🏰", category: "Strategy", description: "Gems untuk upgrade dan percepatan" },
  { id: 10, name: "Roblox", slug: "roblox", icon: "🧱", category: "Sandbox", description: "Robux untuk games dan avatar items" },
  { id: 11, name: "Arena of Valor", slug: "arena-of-valor", icon: "🗡️", category: "MOBA", description: "Vouchers untuk heroes dan skins" },
  { id: 12, name: "Point Blank", slug: "point-blank", icon: "💥", category: "FPS", description: "Cash untuk senjata dan item" },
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
                className="group p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{game.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                        {game.name}
                      </h3>
                      <span className="text-[10px] px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full font-semibold">
                        {game.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{game.description}</p>
                  </div>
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
