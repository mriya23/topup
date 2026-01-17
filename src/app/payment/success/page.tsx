"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import { CheckCircle2, XCircle, ArrowLeft, Home, History } from "lucide-react";

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const externalId = searchParams.get("external_id");

  const isSuccess = status !== "failed";

  return (
    <div className="max-w-md mx-auto text-center">
      <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
        isSuccess ? "bg-green-500/20" : "bg-red-500/20"
      }`}>
        {isSuccess ? (
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        ) : (
          <XCircle className="w-12 h-12 text-red-500" />
        )}
      </div>

      <h1 className="text-3xl md:text-4xl font-black mb-4">
        {isSuccess ? (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
            Pembayaran Berhasil!
          </span>
        ) : (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">
            Pembayaran Gagal
          </span>
        )}
      </h1>

      <p className="text-gray-400 mb-8">
        {isSuccess
          ? "Terima kasih! Top up kamu sedang diproses dan akan masuk ke akun game dalam beberapa menit."
          : "Pembayaran tidak berhasil. Silakan coba lagi atau hubungi customer service kami."}
      </p>

      {externalId && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-8">
          <p className="text-sm text-gray-500 mb-1">Order ID</p>
          <p className="text-white font-mono text-sm">{externalId}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/history"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-500/20 border border-purple-500/50 text-purple-300 font-semibold rounded-xl hover:bg-purple-500/30 transition-colors"
        >
          <History className="w-4 h-4" />
          Lihat Riwayat
        </Link>
        <Link
          href="/games"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Top Up Lagi
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all"
        >
          <Home className="w-4 h-4" />
          Beranda
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-6 flex items-center">
        <Suspense fallback={
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/10 animate-pulse" />
            <div className="h-10 bg-white/10 rounded mb-4 animate-pulse" />
            <div className="h-6 bg-white/10 rounded mb-8 animate-pulse" />
          </div>
        }>
          <PaymentStatusContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
