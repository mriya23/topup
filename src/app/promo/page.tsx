import React from "react";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";
import { Clock, Percent, Gift, Zap } from "lucide-react";

const promos = [
  {
    id: 1,
    title: "Diskon 20% Mobile Legends",
    description: "Dapatkan diskon 20% untuk semua pembelian diamonds Mobile Legends. Promo terbatas!",
    discount: "20%",
    code: "MLBB20",
    validUntil: "31 Jan 2026",
    icon: Percent,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Cashback Free Fire",
    description: "Cashback 15% untuk pembelian diamonds Free Fire pertama kamu di JackHub.",
    discount: "15%",
    code: "FFNEW15",
    validUntil: "28 Feb 2026",
    icon: Gift,
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: 3,
    title: "Flash Sale Genshin",
    description: "Flash sale Genesis Crystals setiap hari Jumat jam 7-9 malam. Diskon hingga 25%!",
    discount: "25%",
    code: "GENSHINFLASH",
    validUntil: "Setiap Jumat",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    title: "Bundle Hemat PUBG",
    description: "Beli UC PUBG dengan harga spesial. Semakin banyak beli, semakin hemat!",
    discount: "30%",
    code: "PUBGBUNDLE",
    validUntil: "15 Feb 2026",
    icon: Percent,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 5,
    title: "Member Baru Gratis 50 Diamonds",
    description: "Daftar sekarang dan dapatkan 50 diamonds gratis untuk game pilihanmu!",
    discount: "FREE",
    code: "NEWMEMBER",
    validUntil: "31 Mar 2026",
    icon: Gift,
    color: "from-red-500 to-pink-500",
  },
  {
    id: 6,
    title: "Double Points Weekend",
    description: "Setiap akhir pekan, dapatkan 2x loyalty points untuk semua transaksi!",
    discount: "2X",
    code: "WEEKEND2X",
    validUntil: "Setiap Weekend",
    icon: Clock,
    color: "from-indigo-500 to-purple-500",
  },
];

export default function PromoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              Promo{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Spesial
              </span>
            </h1>
            <p className="text-gray-400 text-lg">
              Jangan lewatkan promo dan diskon menarik untuk top up game favoritmu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo) => {
              const IconComponent = promo.icon;
              return (
                <div
                  key={promo.id}
                  className="group relative bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className={`h-2 bg-gradient-to-r ${promo.color}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${promo.color} flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <span className={`text-2xl font-black bg-gradient-to-r ${promo.color} bg-clip-text text-transparent`}>
                        {promo.discount}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {promo.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {promo.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Kode Promo</p>
                        <code className="text-purple-400 font-mono font-bold bg-purple-500/10 px-2 py-1 rounded">
                          {promo.code}
                        </code>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Berlaku</p>
                        <p className="text-sm text-gray-300 font-semibold">{promo.validUntil}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block p-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-4">
                Mau promo lebih banyak?
              </h2>
              <p className="text-gray-400 mb-6">
                Join Discord kami untuk info promo eksklusif dan giveaway!
              </p>
              <Link
                href="https://discord.gg/d2cGPUk5"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all"
              >
                Join Discord
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
