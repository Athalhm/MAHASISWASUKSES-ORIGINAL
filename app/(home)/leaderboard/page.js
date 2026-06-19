"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Medal,
  Crown,
  Loader2,
  AlertCircle,
  RefreshCcw,
  TrendingUp,
} from "lucide-react";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [myStats, setMyStats] = useState({ rank: 47, totalXp: 2450 });
  const [activeTab, setActiveTab] = useState("top100");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackLeaderboard = [
    { id: 1, name: "Ahmad Pratama", xp: 12450, rank: 1, isFriend: true },
    { id: 2, name: "Siti Nurhaliza", xp: 11280, rank: 2, isFriend: true },
    { id: 3, name: "Budi Santoso", xp: 10950, rank: 3, isFriend: false },
    { id: 4, name: "Ahmad Pratama", xp: 9870, rank: 4, isFriend: false },
    { id: 5, name: "Ahmad Pratama", xp: 8650, rank: 5, isFriend: true },
    { id: 6, name: "Ahmad Pratama", xp: 7920, rank: 6, isFriend: false },
  ];

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch("/api/v1/leaderboard", {
        method: "GET",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (!response.ok) throw new Error("Gagal memuat data leaderboard");

      const data = await response.json();

      const list = Array.isArray(data)
        ? data
        : data?.data || data?.leaderboard || fallbackLeaderboard;

      setLeaderboard(list);
      setMyStats({
        rank: data?.my_rank || data?.rank || 47,
        totalXp: data?.my_xp || data?.total_xp || 2450,
      });
    } catch {
      setError(
        "Data leaderboard gagal dimuat. Menampilkan data fallback sementara."
      );
      setLeaderboard(fallbackLeaderboard);
      setMyStats({ rank: 47, totalXp: 2450 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const filteredLeaderboard = useMemo(() => {
    if (activeTab === "friends") {
      return leaderboard.filter((user) => user.is_friend || user.isFriend);
    }

    return leaderboard.slice(0, 100);
  }, [leaderboard, activeTab]);

  const getName = (user) => user.full_name || user.name || "Nama Pengguna";
  const getXp = (user) => user.xp || user.total_xp || 0;

  return (
    <main className="min-h-screen bg-white px-[30px] py-[23px]">
      <section className="mx-auto w-full max-w-[899px]">
        <section className="rounded-[14px] bg-gradient-to-r from-[#ff1f2d] to-[#8d1018] px-[28px] pb-[22px] pt-[25px]">
          <div className="flex items-center gap-3">
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[9px] bg-white/25">
              <Trophy className="h-6 w-6 text-white" strokeWidth={1.7} />
            </div>

            <div>
              <h1 className="text-[18px] font-bold leading-none text-white">
                Leaderboard
              </h1>
              <p className="mt-[10px] text-[12px] font-medium text-white">
                Lihat peringkat pengguna teratas
              </p>
            </div>
          </div>

          <div className="mt-[32px] grid grid-cols-1 gap-[62px] sm:grid-cols-2">
            <div className="rounded-[8px] bg-white/25 px-[18px] py-[12px] text-white">
              <p className="text-[12px] font-medium">Peringkat Anda</p>
              <p className="mt-[13px] text-[12px] font-semibold">
                #{myStats.rank}
              </p>
            </div>

            <div className="rounded-[8px] bg-white/25 px-[18px] py-[12px] text-white">
              <p className="text-[12px] font-medium">Total XP</p>
              <p className="mt-[13px] text-[12px] font-semibold">
                {Number(myStats.totalXp).toLocaleString("id-ID")}
              </p>
            </div>
          </div>
        </section>

        {error && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-xs text-red-600">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>

            <button
              onClick={fetchLeaderboard}
              className="flex items-center gap-1 font-semibold"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              Coba lagi
            </button>
          </div>
        )}

        <div className="mt-[25px] flex items-center gap-[20px] pl-[31px]">
          <button
            onClick={() => setActiveTab("top100")}
            className={`flex h-[31px] items-center gap-2 rounded-[5px] px-[12px] text-[12px] font-medium shadow-md transition ${
              activeTab === "top100"
                ? "bg-[#ff1f2d] text-white"
                : "border border-gray-100 bg-white text-[#ff1f2d]"
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            Top 100
          </button>

          <button
            onClick={() => setActiveTab("friends")}
            className={`h-[31px] rounded-[5px] px-[12px] text-[12px] font-medium shadow-md transition ${
              activeTab === "friends"
                ? "bg-[#ff1f2d] text-white"
                : "border border-gray-100 bg-white text-[#ff1f2d]"
            }`}
          >
            Teman
          </button>
        </div>

        {loading ? (
          <div className="flex h-[250px] items-center justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin" />
              Memuat leaderboard...
            </div>
          </div>
        ) : (
          <>
            <section className="mt-[13px] grid grid-cols-1 items-end gap-[78px] md:grid-cols-3">
              {filteredLeaderboard.slice(0, 3).map((user, index) => {
                const rank = user.rank || index + 1;

                const podiumStyle =
                  rank === 1
                    ? "md:order-2 h-[166px] bg-gradient-to-b from-[#ffa914] to-[#ff7a00]"
                    : rank === 2
                    ? "md:order-1 h-[135px] bg-gradient-to-b from-[#666666] to-[#3f3f3f]"
                    : "md:order-3 h-[113px] bg-gradient-to-b from-[#8a521f] to-[#7a4518]";

                return (
                  <div
                    key={user.id || index}
                    className={`flex flex-col items-center justify-center rounded-[12px] text-white ${podiumStyle}`}
                  >
                    <div className="mb-[17px] flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white">
                      <Medal className="h-4 w-4 text-black" />
                    </div>

                    <p className="text-[12px] font-medium">{getName(user)}</p>

                    <p className="mt-[12px] text-[12px] font-medium">
                      {Number(getXp(user)).toLocaleString("id-ID")} XP
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="mt-[12px] overflow-hidden rounded-[6px] border border-[#666] bg-white">
              <div className="grid grid-cols-[1fr_2fr_1fr] border-b border-[#777] px-[39px] py-[15px] text-[14px] font-bold text-black">
                <div>Peringkat</div>
                <div>Pengguna</div>
                <div className="text-right">XP</div>
              </div>

              {filteredLeaderboard.length === 0 ? (
                <div className="flex h-40 items-center justify-center text-sm text-gray-500">
                  Tidak ada data leaderboard.
                </div>
              ) : (
                filteredLeaderboard.map((user, index) => {
                  const rank = user.rank || index + 1;

                  return (
                    <div
                      key={user.id || index}
                      className="grid grid-cols-[1fr_2fr_1fr] items-center border-b border-[#777] px-[43px] py-[13px]"
                    >
                      <div className="flex items-center">
                        {rank === 1 ? (
                          <Crown className="h-5 w-5 text-black" />
                        ) : rank === 2 || rank === 3 ? (
                          <Medal className="h-5 w-5 text-black" />
                        ) : (
                          <span className="ml-[4px] text-[12px] font-medium text-black">
                            {rank}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-[31px]">
                        <div className="h-[37px] w-[37px] rounded-full bg-[#ff1f2d]" />

                        <p className="text-[12px] font-medium text-black">
                          {getName(user)}
                        </p>
                      </div>

                      <div className="text-right text-[12px] font-medium text-black">
                        {Number(getXp(user)).toLocaleString("id-ID")}
                      </div>
                    </div>
                  );
                })
              )}
            </section>
          </>
        )}
      </section>
    </main>
  );
}