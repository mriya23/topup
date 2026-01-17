import React from "react";
import Image from "next/image";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";

const games = [
  { id: 1, name: "Mobile Legends", slug: "mobile-legends", image: "https://play-lh.googleusercontent.com/Iut-M5VavibzfSd9QTrrWxbqNArkrHZs9aFDfPvr9vKscK24BdOSETGwXTPWFjhXrQ=w480-h960-rw", category: "MOBA", description: "Top up Diamonds untuk hero dan skin favoritmu" },
  { id: 2, name: "Free Fire", slug: "free-fire", image: "https://play-lh.googleusercontent.com/wwCsLW_Db9V7Z9A2WKRNP8mdEbvoyzWFD_MHpnL1X_-WmsLPRFnEZT2Lf7v0kzaKXBOh=w480-h960-rw", category: "Battle Royale", description: "Beli Diamonds untuk karakter dan bundle eksklusif" },
  { id: 3, name: "PUBG Mobile", slug: "pubg-mobile", image: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsJuWduRJpDeZG0Hnb0yjf2nWqO7VaGKL10-G5UIygxED-WNOc3pg=w480-h960-rw", category: "Battle Royale", description: "UC untuk skins, Royale Pass, dan item lainnya" },
  { id: 4, name: "Genshin Impact", slug: "genshin-impact", image: "https://play-lh.googleusercontent.com/QHif4Z2iULp16x4sXrlyPfvne0n_t9tbG8-T3k_Om-SBdh3Ze2Gavy0G8Fc7Ntnlhg=w480-h960-rw", category: "RPG", description: "Genesis Crystals untuk Primogems dan Wishes" },
  { id: 5, name: "Valorant", slug: "valorant", image: "https://play-lh.googleusercontent.com/BcpL9AHj2PgCiMHKxBPpgUyEOHF8f9KqcCVPPTq5t2FbIvXJm88NqkNnxJ8z4EtepBE=w480-h960-rw", category: "FPS", description: "VP untuk skins senjata dan Battle Pass" },
  { id: 6, name: "Honkai: Star Rail", slug: "honkai-star-rail", image: "https://play-lh.googleusercontent.com/yw1xrp7k8pyxGWELDuXZUJLVVhAE0tqxyYnMKjMd6KxzYM5TDYJ6JRqrJl8xF6yPn6s=w480-h960-rw", category: "RPG", description: "Oneiric Shard untuk Stellar Jade dan Passes" },
  { id: 7, name: "Call of Duty Mobile", slug: "cod-mobile", image: "https://play-lh.googleusercontent.com/8Fg-VoWnq0Lx4LSRULYZbKSbMulFvPz5wt1QJvpcKwTmBLf_3RjhLmXLbJLrP6gg0A=w480-h960-rw", category: "FPS", description: "CP untuk Battle Pass dan item eksklusif" },
  { id: 8, name: "League of Legends: Wild Rift", slug: "wild-rift", image: "https://play-lh.googleusercontent.com/T9EdF1FyPg-gQZAYEO05yJPYHlZYYCIwTK54tKvvJg09KUq3M_-_Tj3h1v5nJcqvgg=w480-h960-rw", category: "MOBA", description: "Wild Cores untuk champions dan skins" },
  { id: 9, name: "Clash of Clans", slug: "clash-of-clans", image: "https://play-lh.googleusercontent.com/LByrur1mTmPeNr0ljI-uAUcct1rzmTve5Esau1SwoAzjBXQUby6uHIfHbF9TAT51mgHm=w480-h960-rw", category: "Strategy", description: "Gems untuk upgrade dan percepatan" },
  { id: 10, name: "Roblox", slug: "roblox", image: "https://play-lh.googleusercontent.com/WNWZaxi9RdJKe2GQM3vqXIAkk69mnIl4Cc8EyZcir2SKlVOxeUv9jvj1mfpG6qUjCV0=w480-h960-rw", category: "Sandbox", description: "Robux untuk games dan avatar items" },
  { id: 11, name: "Arena of Valor", slug: "arena-of-valor", image: "https://play-lh.googleusercontent.com/D8wDtNO9SWuW7PBEoiXxHhwM2EUq2xPmKm0T7jQ5dfXpvMBK2YFvuJZw3FO_RIAOIc4=w480-h960-rw", category: "MOBA", description: "Vouchers untuk heroes dan skins" },
  { id: 12, name: "Zenless Zone Zero", slug: "zenless-zone-zero", image: "https://play-lh.googleusercontent.com/JfHhFFnKXtKbpL7_O8xRj_9w0C6rdT8c7BQZpH_LMWVj9D3E-xGUJ-7iAx6rJaIvag=w480-h960-rw", category: "RPG", description: "Polychrome untuk Signals dan items" },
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
