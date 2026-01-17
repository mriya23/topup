"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Gamepad2, Star, ArrowLeft, CreditCard } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";

type Game = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  publisher: string;
};

type Package = {
  id: string;
  name: string;
  description: string;
  amount: number;
  price: number;
  is_popular: boolean;
};

export default function GameTopUpPage() {
  const params = useParams();
  const [game, setGame] = useState<Game | null>(null);
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [userId, setUserId] = useState("");
  const [serverId, setServerId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      const response = await fetch(`/api/games/${params.slug}`);
      if (response.ok) {
        const data = await response.json();
        setGame(data.game);
        setPackages(data.packages);
      }
      setLoading(false);
    }

    fetchData();
  }, [params.slug, supabase.auth]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = async () => {
    if (!selectedPackage || !userId) {
      alert("Pilih paket dan masukkan User ID");
      return;
    }

    setProcessing(true);
    try {
      const response = await fetch("/api/xendit/create-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: selectedPackage.price,
          gameName: game?.name,
          packageName: selectedPackage.name,
          userId: userId,
          serverId: serverId || undefined,
          gameId: game?.id,
          packageId: selectedPackage.id,
          authUserId: user?.id,
          email: user?.email,
        }),
      });

      const data = await response.json();
      if (data.success && data.invoiceUrl) {
        window.location.href = data.invoiceUrl;
      } else {
        alert("Gagal membuat invoice");
      }
    } catch {
      alert("Terjadi kesalahan");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-black">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col bg-black">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4 bg-white/5 border-white/10">
            <CardHeader className="text-center">
              <Gamepad2 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <CardTitle className="text-white">Game Tidak Ditemukan</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-400 mb-4">
                Game yang Anda cari tidak tersedia.
              </p>
              <Link href="/games">
                <Button>Kembali ke Games</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-28 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/games" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Games
          </Link>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="relative rounded-2xl overflow-hidden mb-4 h-48">
                  <Image
                    src={game.image_url}
                    alt={game.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h1 className="text-2xl font-bold text-white">{game.name}</h1>
                    <p className="text-gray-300 text-sm">{game.publisher}</p>
                  </div>
                </div>
              <p className="text-gray-400 mb-6">{game.description}</p>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Masukkan Data Akun</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="userId" className="text-gray-300">User ID *</Label>
                    <Input
                      id="userId"
                      placeholder="Masukkan User ID"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="bg-white/5 border-white/10 text-white mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="serverId" className="text-gray-300">Server ID (Opsional)</Label>
                    <Input
                      id="serverId"
                      placeholder="Masukkan Server ID"
                      value={serverId}
                      onChange={(e) => setServerId(e.target.value)}
                      className="bg-white/5 border-white/10 text-white mt-1"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">Pilih Paket</h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {packages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                      selectedPackage?.id === pkg.id
                        ? "border-purple-500 bg-purple-500/20"
                        : "border-white/10 bg-white/5 hover:border-purple-500/50"
                    }`}
                  >
                    {pkg.is_popular && (
                      <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    )}
                    <p className="font-bold text-white">{pkg.name}</p>
                    <p className="text-purple-400 font-semibold">{formatPrice(pkg.price)}</p>
                  </button>
                ))}
              </div>

              {selectedPackage && (
                <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 mb-4">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Paket Dipilih</span>
                      <span className="text-white font-bold">{selectedPackage.name}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Harga</span>
                      <span className="text-white font-bold">{formatPrice(selectedPackage.price)}</span>
                    </div>
                    {userId && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">User ID</span>
                        <span className="text-white">{userId} {serverId && `(${serverId})`}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              <Button
                onClick={handleCheckout}
                disabled={!selectedPackage || !userId || processing}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg font-bold"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Bayar Sekarang
                  </>
                )}
              </Button>

              {!user && (
                <p className="text-center text-gray-400 text-sm mt-4">
                  <Link href="/auth/login" className="text-purple-400 hover:underline">Login</Link> untuk menyimpan riwayat transaksi
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
