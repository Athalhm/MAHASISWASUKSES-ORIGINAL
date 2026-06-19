"use client";

import { useEffect, useState } from "react";
import {
  House,
  Medal,
  MessageSquare,
  Brain,
  Trophy,
  Target,
  ChevronDown,
  CircleUserRound,
  Coins,
  RefreshCcw,
} from "lucide-react";

export default function RootLayout({ children }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [xp, setXp] = useState(null);
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menus = [
    { name: "Dashboard", icon: House },
    { name: "Achievement", icon: Medal },
    { name: "Forum", icon: MessageSquare },
    { name: "Quiz", icon: Brain },
    { name: "Leaderboard", icon: Trophy },
    { name: "Target dan Tugas", icon: Target },
  ];

  const fetchLayoutData = async () => {
    try {
      setLoading(true);
      setError("");

      // Ganti endpoint sesuai backend kamu
      const response = await fetch("/api/layout-navbar", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Gagal mengambil data layout");
      }

      const data = await response.json();

      setUser(data?.user || null);
      setXp(data?.xp ?? data?.coins ?? 2450);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan");
      setUser(null);
      setXp(2450);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLayoutData();
  }, []);

  const displayName = user?.name || "Azhar Susanto";
  const displayAvatar = user?.avatar || null;
  const displayXp = new Intl.NumberFormat("en-US").format(Number(xp ?? 2450));

  return (
    <html lang="id">
      <body className="min-h-screen bg-[#efefef] text-[#191919] antialiased">
        <div className="min-h-screen w-full">
          {/* HEADER UTAMA */}
          <header className="w-full border-x border-t border-b border-[#242424] bg-[#f3f3f3]">
            <div className="flex min-h-[98px] w-full items-center justify-between px-10">
              {/* Kiri */}
              <div className="flex items-center gap-4">
                <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-b from-[#ff2338] to-[#8b0c12]">
                  {/*
                    Tempel logo kamu di sini, contoh:
                    <img
                      src="/logo.png"
                      alt="Mahasiswa Sukses"
                      className="h-full w-full object-cover"
                    />
                  */}
                </div>

                <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#171717]">
                  Mahasiswa Sukses
                </h1>
              </div>

              {/* Kanan */}
              <div className="flex items-center gap-5">
                {/* XP badge */}
                <div className="flex h-[38px] items-center gap-1.5 rounded-[10px] bg-[#fde8eb] px-3 text-[#d85b69]">
                  {loading ? (
                    <>
                      <div className="h-4 w-4 animate-pulse rounded-full bg-[#efc1c7]" />
                      <div className="h-3 w-16 animate-pulse rounded bg-[#efc1c7]" />
                    </>
                  ) : (
                    <>
                      <Coins size={14} strokeWidth={2} />
                      <span className="text-[12px] font-medium">{displayXp} XP</span>
                    </>
                  )}
                </div>

                {/* Profile */}
                <button
                  type="button"
                  className="flex h-[48px] min-w-[300px] items-center justify-between rounded-[14px] border border-[#cfcfcf] bg-[#f5f5f5] px-4 shadow-[0_0_0_1px_rgba(0,0,0,0.01)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#d8def7]">
                      {loading ? (
                        <div className="h-7 w-7 animate-pulse rounded-full bg-[#cfd5ef]" />
                      ) : displayAvatar ? (
                        <img
                          src={displayAvatar}
                          alt={displayName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <CircleUserRound size={18} className="text-[#5d6b95]" />
                      )}
                    </div>

                    <span className="truncate text-[14px] font-medium text-[#212121]">
                      {loading ? "Loading..." : displayName}
                    </span>
                  </div>

                  <ChevronDown size={20} strokeWidth={2.2} className="text-[#202020]" />
                </button>
              </div>
            </div>

            {/* Error fallback */}
            {error && (
              <div className="border-t border-[#d9b3b8] bg-[#fff1f3] px-10 py-2">
                <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#b5475a]">
                  <p>Data header gagal dimuat. Menampilkan data fallback sementara.</p>
                  <button
                    type="button"
                    onClick={fetchLayoutData}
                    className="inline-flex items-center gap-2 rounded-md border border-[#e6b7bf] bg-white px-3 py-1.5 font-medium"
                  >
                    <RefreshCcw size={14} />
                    Coba lagi
                  </button>
                </div>
              </div>
            )}
          </header>

          {/* NAVBAR */}
          <nav className="w-full border-x border-b border-[#bdbdbd] bg-[#f8f8f8]">
            <div className="w-full overflow-x-auto px-[52px]">
              <div className="flex min-w-max items-center gap-8">
                {menus.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.name;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveMenu(item.name)}
                      className={`relative flex h-[66px] items-center gap-2 whitespace-nowrap border-b-2 px-1 text-[20px] font-medium tracking-[-0.02em] transition ${
                        isActive
                          ? "border-[#ff3d4a] text-[#ff3d4a]"
                          : "border-transparent text-[#191919] hover:text-[#ff3d4a]"
                      }`}
                    >
                      <Icon size={27} strokeWidth={2} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* CONTENT AREA */}
          <main className="min-h-[calc(100vh-164px)] border-x border-[#242424] bg-[#efefef] px-0 py-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}