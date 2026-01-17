"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import { Search, Gamepad2, Loader2 } from "lucide-react";

const games = [
  { id: 1, name: "Mobile Legends", slug: "mobile-legends", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/ml-1768641361839.jpg?width=800&height=600&resize=contain", category: "MOBA", color: "from-blue-600 to-purple-600" },
  { id: 2, name: "Free Fire", slug: "free-fire", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/FF-1768641672306.jpg?width=800&height=600&resize=contain", category: "Battle Royale", color: "from-orange-600 to-red-600" },
  { id: 3, name: "PUBG Mobile", slug: "pubg-mobile", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/pubg-1768641361519.jpeg?width=800&height=600&resize=contain", category: "Battle Royale", color: "from-yellow-600 to-orange-600" },
  { id: 4, name: "Genshin Impact", slug: "genshin-impact", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/gensin-1768641360599.jpg?width=800&height=600&resize=contain", category: "RPG", color: "from-cyan-600 to-blue-600" },
  { id: 5, name: "Valorant", slug: "valorant", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/valorant-1768641361680.jpg?width=800&height=600&resize=contain", category: "FPS", color: "from-red-600 to-pink-600" },
  { id: 6, name: "Honkai: Star Rail", slug: "honkai-star-rail", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/honkai-jpg-1768641361393.jpg?width=800&height=600&resize=contain", category: "RPG", color: "from-purple-600 to-pink-600" },
  { id: 7, name: "Call of Duty Mobile", slug: "cod-mobile", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/codm-1768641360508.jpg?width=800&height=600&resize=contain", category: "FPS", color: "from-green-600 to-teal-600" },
  { id: 8, name: "League of Legends: Wild Rift", slug: "wild-rift", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8d347745-0b12-4006-9c57-597081c2d425/lol-1768641361603.jpg?width=800&height=600&resize=contain", category: "MOBA", color: "from-indigo-600 to-purple-600" },
];

const topUpPackages = [
  { id: 1, diamonds: 86, price: 20000 },
  { id: 2, diamonds: 172, price: 40000 },
  { id: 3, diamonds: 257, price: 60000 },
  { id: 4, diamonds: 344, price: 80000 },
  { id: 5, diamonds: 429, price: 100000 },
  { id: 6, diamonds: 514, price: 120000 },
  { id: 7, diamonds: 706, price: 160000 },
  { id: 8, diamonds: 878, price: 200000 },
  { id: 9, diamonds: 2195, price: 500000 },
  { id: 10, diamonds: 4390, price: 1000000 },
];

export default function TopUpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGame, setSelectedGame] = useState<typeof games[0] | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<typeof topUpPackages[0] | null>(null);
  const [userId, setUserId] = useState("");
  const [serverId, setServerId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePayment = async () => {
    if (!selectedGame || !selectedPackage || !userId) {
      setError("Mohon lengkapi User ID terlebih dahulu");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/xendit/create-invoice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: selectedPackage.price,
          gameName: selectedGame.name,
          packageName: `${selectedPackage.diamonds} Diamonds`,
          userId,
          serverId,
        }),
      });

      const data = await response.json();

      if (data.success && data.invoiceUrl) {
        window.location.href = data.invoiceUrl;
      } else {
        setError(data.error || "Gagal membuat invoice. Silakan coba lagi.");
      }
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Top Up
              </span>{" "}
              Game
            </h1>
            <p className="text-gray-400 text-lg">
              Pilih game dan paket top up yang kamu inginkan
            </p>
          </div>

          {!selectedGame ? (
            <>
              <div className="relative max-w-md mx-auto mb-10">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari game..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {filteredGames.map((game) => (
                  <button
                    key={game.id}
                    onClick={() => setSelectedGame(game)}
                    className="group overflow-hidden bg-white/[0.03] border border-white/5 rounded-2xl hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300 text-left"
                  >
                    <div className="relative w-full h-32 overflow-hidden">
                      <Image
                        src={game.image}
                        alt={game.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                        {game.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{game.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => {
                  setSelectedGame(null);
                  setSelectedPackage(null);
                  setError("");
                }}
                className="text-purple-400 hover:text-purple-300 mb-8 flex items-center gap-2 transition-colors"
              >
                ← Kembali ke daftar game
              </button>

              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                    <Image
                      src={selectedGame.image}
                      alt={selectedGame.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedGame.name}</h2>
                    <p className="text-gray-400">{selectedGame.category}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">User ID *</label>
                    <input
                      type="text"
                      placeholder="Masukkan User ID"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Server ID (Zone ID)</label>
                    <input
                      type="text"
                      placeholder="Masukkan Server ID"
                      value={serverId}
                      onChange={(e) => setServerId(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                    />
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Pilih Nominal</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                {topUpPackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                      selectedPackage?.id === pkg.id
                        ? "bg-purple-500/20 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                        : "bg-white/[0.03] border-white/10 hover:border-purple-500/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Gamepad2 className="w-4 h-4 text-purple-400" />
                      <span className="font-bold text-white">{pkg.diamonds}</span>
                    </div>
                    <p className="text-sm text-gray-400">{formatPrice(pkg.price)}</p>
                  </button>
                ))}
              </div>

              {selectedPackage && (
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Ringkasan Pesanan</h3>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-gray-300">
                      <span>Game</span>
                      <span>{selectedGame.name}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>User ID</span>
                      <span>{userId || "-"}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Server ID</span>
                      <span>{serverId || "-"}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Item</span>
                      <span>{selectedPackage.diamonds} Diamonds</span>
                    </div>
                    <div className="border-t border-white/10 pt-2 mt-2">
                      <div className="flex justify-between text-white font-bold text-lg">
                        <span>Total</span>
                        <span>{formatPrice(selectedPackage.price)}</span>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    onClick={handlePayment}
                    disabled={isLoading}
                    className="w-full py-4 bg-white text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      "Bayar Sekarang"
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
