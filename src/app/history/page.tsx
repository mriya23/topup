"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, History, GamepadIcon, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";

type Transaction = {
  id: string;
  external_id: string;
  game_user_id: string;
  server_id: string | null;
  amount: number;
  status: string;
  payment_method: string | null;
  created_at: string;
  games: {
    name: string;
    image_url: string;
  } | null;
  packages: {
    name: string;
  } | null;
};

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data } = await supabase
          .from("transactions")
          .select(`
            *,
            games (name, image_url),
            packages (name)
          `)
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        setTransactions(data || []);
      }
      setLoading(false);
    }

    fetchData();
  }, [supabase]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return <Badge className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" />Sukses</Badge>;
      case "PENDING":
        return <Badge className="bg-yellow-500"><Clock className="w-3 h-3 mr-1" />Menunggu</Badge>;
      case "EXPIRED":
        return <Badge className="bg-gray-500"><AlertCircle className="w-3 h-3 mr-1" />Kadaluarsa</Badge>;
      case "FAILED":
        return <Badge className="bg-red-500"><XCircle className="w-3 h-3 mr-1" />Gagal</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardHeader className="text-center">
              <History className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <CardTitle>Login untuk Melihat Riwayat</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">
                Silakan login terlebih dahulu untuk melihat riwayat transaksi Anda.
              </p>
              <Link href="/auth/login">
                <Button>Login Sekarang</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <History className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Riwayat Transaksi</h1>
        </div>

        {transactions.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <GamepadIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">Belum Ada Transaksi</h2>
              <p className="text-muted-foreground mb-4">
                Anda belum melakukan transaksi apapun. Mulai top up game favorit Anda sekarang!
              </p>
              <Link href="/games">
                <Button>Lihat Game</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {transactions.map((tx) => (
              <Card key={tx.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {tx.games?.image_url && (
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={tx.games.image_url}
                            alt={tx.games.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold">{tx.games?.name || "Unknown Game"}</h3>
                        <p className="text-sm text-muted-foreground">
                          {tx.packages?.name || "Package"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ID: {tx.game_user_id} {tx.server_id && `(${tx.server_id})`}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                      <span className="font-bold text-lg">{formatPrice(tx.amount)}</span>
                      {getStatusBadge(tx.status)}
                      <span className="text-xs text-muted-foreground">
                        {formatDate(tx.created_at)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
