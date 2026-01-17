import React from "react";
import Image from "next/image";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";

const games = [
  { id: 1, name: "Mobile Legends", slug: "mobile-legends", image: "https://play-lh.googleusercontent.com/ha1vofHtP-9xL6SyLaKxqJ_tYz5FMHvniJcXjlwQaaMUQeMU3LD1J3zyWNLfPYqWZQ", category: "MOBA", description: "Top up Diamonds untuk hero dan skin favoritmu" },
  { id: 2, name: "Free Fire", slug: "free-fire", image: "https://play-lh.googleusercontent.com/AWOxjD8-fiFq2gw9T9r1_CaYnLPg0qy_HDfIpF2K-wkxBKFZnHY6gYBHD8J_V6dP5Q", category: "Battle Royale", description: "Beli Diamonds untuk karakter dan bundle eksklusif" },
  { id: 3, name: "PUBG Mobile", slug: "pubg-mobile", image: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsJuWduRJpDeZG0Hnb0yjf2nWqO7VaGKL10-G5UIygxED-WNOc3pg", category: "Battle Royale", description: "UC untuk skins, Royale Pass, dan item lainnya" },
  { id: 4, name: "Genshin Impact", slug: "genshin-impact", image: "https://play-lh.googleusercontent.com/1DeTVr4GXVB-gNIhqFAfTfZlzogikfOlhvQ2mIlrRJ9_6y0c9DJRrcBqLPXdPZJmYA", category: "RPG", description: "Genesis Crystals untuk Primogems dan Wishes" },
  { id: 5, name: "Valorant", slug: "valorant", image: "https://upload.wikimedia.org/wikipedia/en/b/ba/Valorant_cover.jpg", category: "FPS", description: "VP untuk skins senjata dan Battle Pass" },
  { id: 6, name: "Honkai: Star Rail", slug: "honkai-star-rail", image: "https://play-lh.googleusercontent.com/KnXPeI5zXg5p9qj-AI3Lkz7jgECoLZKqt8jSqKj7nPxULq6sL7P4K4gC4mC7r6O3", category: "RPG", description: "Oneiric Shard untuk Stellar Jade dan Passes" },
  { id: 7, name: "Call of Duty Mobile", slug: "cod-mobile", image: "https://play-lh.googleusercontent.com/a0_5J0zCQx8lD6pqcJPUMa1_zxM8L_G1bVJXmqjhC8FUJKjqTJcCcDa6mZsKb0lnFg", category: "FPS", description: "CP untuk Battle Pass dan item eksklusif" },
  { id: 8, name: "League of Legends: Wild Rift", slug: "wild-rift", image: "https://play-lh.googleusercontent.com/kNcZdJQX8jB6RDOj0WB9q5zFPOxkC1T3FUQ3BaQjY2CdI2UKt5_OEqvr8eH0LMU8Ug", category: "MOBA", description: "Wild Cores untuk champions dan skins" },
  { id: 9, name: "Clash of Clans", slug: "clash-of-clans", image: "https://play-lh.googleusercontent.com/LByrur1mTmPeNr0ljI-uAUcct1rzmTve5Esau1SwoAzjBXQUby6uHIfHbF9TAT51mgHm", category: "Strategy", description: "Gems untuk upgrade dan percepatan" },
  { id: 10, name: "Roblox", slug: "roblox", image: "https://play-lh.googleusercontent.com/WNWZaxi9RdJKe2GQM3vqXIAkk69mnIl4Cc8EyZCjvpM6zqTNcMaL-2d0HLCHEoE9Vg", category: "Sandbox", description: "Robux untuk games dan avatar items" },
  { id: 11, name: "Arena of Valor", slug: "arena-of-valor", image: "https://play-lh.googleusercontent.com/lsJ0kTnwZT_0vGm1_2zUmVQbLsMx2W4Sf3Y4S5Rl4A0MzWzUNz8PL1e3P3nAxjABhw", category: "MOBA", description: "Vouchers untuk heroes dan skins" },
  { id: 12, name: "Point Blank", slug: "point-blank", image: "https://upload.wikimedia.org/wikipedia/en/d/d6/Point_Blank_game_logo.png", category: "FPS", description: "Cash untuk senjata dan item" },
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
                  <Image
                    src={game.image}
                    alt={game.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    unoptimized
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
