"use client";

import { useEffect, useMemo, useState } from "react";
import { Lock, Medal, RefreshCcw, Share2, Star, Trophy } from "lucide-react";

export default function AchievementPage() {
  const fallbackSummary = {
    total_achievement: 6,
    unlocked: 3,
    total_xp_earned: 450,
  };

  const fallbackAchievements = [
    {
      id: 1,
      title: "First Step",
      description: "Selesaikan quest pertama Anda",
      category: "quest",
      xp: 100,
      icon: "trophy",
      color: "orange",
      unlocked: true,
    },
    {
      id: 2,
      title: "Community Helper",
      description: "Posting 10 komentar di forum",
      category: "sosial",
      xp: 150,
      icon: "medal",
      color: "red",
      unlocked: true,
    },
    {
      id: 3,
      title: "Week Warrior",
      description: "Login selama 7 hari berturut-turut",
      category: "spesial",
      xp: 200,
      icon: "star",
      color: "red",
      unlocked: true,
    },
    {
      id: 4,
      title: "Quest Master",
      description: "Selesaikan quest pertama Anda",
      category: "quest",
      xp: 500,
      icon: "trophy",
      color: "orange",
      unlocked: false,
    },
    {
      id: 5,
      title: "Social Butterfly",
      description: "Selesaikan quest pertama Anda",
      category: "sosial",
      xp: 300,
      icon: "trophy",
      color: "orange",
      unlocked: false,
    },
    {
      id: 6,
      title: "Legend",
      description: "Raih peringkat 1 di leaderboard",
      category: "spesial",
      xp: 1000,
      icon: "trophy",
      color: "orange",
      unlocked: false,
    },
  ];

  const [summary, setSummary] = useState(fallbackSummary);
  const [achievements, setAchievements] = useState(fallbackAchievements);
  const [activeCategory, setActiveCategory] = useState("semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const categories = [
    { label: "Semua", value: "semua" },
    { label: "Quest", value: "quest" },
    { label: "Sosial", value: "sosial" },
    { label: "Spesial", value: "spesial" },
  ];

  const fetchAchievementData = async () => {
    try {
      setLoading(true);
      setError(false);

      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const [summaryRes, achievementRes] = await Promise.all([
        fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/achievements/status`,
          {
            headers: {
              "Content-Type": "application/json",
              ...(token && { Authorization: `Bearer ${token}` }),
            },
            cache: "no-store",
          }
        ),
        fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/achievements`, {
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          cache: "no-store",
        }),
      ]);

      if (!summaryRes.ok || !achievementRes.ok) {
        throw new Error("Gagal mengambil data achievement");
      }

      const summaryData = await summaryRes.json();
      const achievementData = await achievementRes.json();

      setSummary({
        total_achievement:
          summaryData.total_achievement ?? fallbackSummary.total_achievement,
        unlocked: summaryData.unlocked ?? fallbackSummary.unlocked,
        total_xp_earned:
          summaryData.total_xp_earned ?? fallbackSummary.total_xp_earned,
      });

      setAchievements(
        Array.isArray(achievementData) ? achievementData : fallbackAchievements
      );
    } catch (err) {
      console.error(err);
      setError(true);
      setSummary(fallbackSummary);
      setAchievements(fallbackAchievements);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAchievementData();
  }, []);

  const filteredAchievements = useMemo(() => {
    if (activeCategory === "semua") return achievements;

    return achievements.filter(
      (item) => item.category?.toLowerCase() === activeCategory
    );
  }, [achievements, activeCategory]);

  const AchievementIcon = ({ item }) => {
    const size = 18;
    const className = "text-white";

    if (item.icon === "medal") return <Medal size={size} className={className} />;
    if (item.icon === "star") return <Star size={size} className={className} />;

    return <Trophy size={size} className={className} />;
  };

  return (
    <main className="min-h-screen w-full bg-white px-8 py-16">
      <section className="mx-auto w-full max-w-[1200px]">
        <div className="rounded-2xl bg-gradient-to-r from-[#ff1f2f] to-[#8b0e15] px-10 py-9 text-white">
          <div className="mb-9 flex items-center justify-between">
            <h1 className="text-xl font-semibold tracking-wide">
              Achievement Status
            </h1>

            {error && (
              <button
                onClick={fetchAchievementData}
                className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium hover:bg-white/25"
              >
                <RefreshCcw size={14} />
                Coba lagi
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid max-w-[520px] grid-cols-3 gap-12">
              {[1, 2, 3].map((item) => (
                <div key={item} className="space-y-3">
                  <div className="h-3 w-24 animate-pulse rounded bg-white/30" />
                  <div className="h-4 w-8 animate-pulse rounded bg-white/40" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid max-w-[520px] grid-cols-3 gap-12">
              <div>
                <p className="mb-3 text-xs font-semibold">Total Achievement</p>
                <p className="text-sm font-semibold">
                  {summary.total_achievement}
                </p>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold">Terbuka</p>
                <p className="text-sm font-semibold">{summary.unlocked}</p>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold">Total XP Earned</p>
                <p className="text-sm font-semibold">
                  {summary.total_xp_earned}
                </p>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            Data achievement gagal dimuat. Menampilkan data fallback sementara.
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          {categories.map((category) => {
            const active = activeCategory === category.value;

            return (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`rounded-md px-4 py-2 text-sm shadow-md transition ${
                  active
                    ? "bg-[#ff1f2f] text-white"
                    : "border border-gray-100 bg-white text-black hover:bg-gray-50"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-11 grid gap-x-11 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? [1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-[210px] animate-pulse rounded-2xl bg-gray-100"
                />
              ))
            : filteredAchievements.map((item) => {
                const unlocked =
                  item.unlocked ?? item.is_unlocked ?? item.isUnlocked ?? false;

                return (
                  <article
                    key={item.id}
                    className={`min-h-[210px] rounded-2xl border border-gray-100 px-6 py-6 shadow-[0_4px_4px_rgba(0,0,0,0.25)] ${
                      unlocked ? "bg-white" : "bg-[#bfbfbf]"
                    }`}
                  >
                    <div className="mb-5 flex items-start justify-between">
                      <div
                        className={`flex h-[43px] w-[43px] items-center justify-center rounded ${
                          item.color === "red" ? "bg-[#f51f32]" : "bg-[#d89125]"
                        }`}
                      >
                        <AchievementIcon item={item} />
                      </div>

                      {!unlocked && (
                        <Lock size={18} className="mt-3 text-[#555555]" />
                      )}
                    </div>

                    <h2 className="text-sm font-medium text-[#111111]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-sm text-[#555555]">
                      {item.description}
                    </p>

                    <div
                      className={`mt-4 h-px w-full ${
                        unlocked ? "bg-gray-200" : "bg-[#a6a6a6]"
                      }`}
                    />

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm font-medium text-[#d97d13]">
                        +{item.xp} XP
                      </p>

                      {unlocked && (
                        <button
                          type="button"
                          className="text-[#3f3f3f] hover:text-[#ff1f2f]"
                          aria-label={`Bagikan ${item.title}`}
                        >
                          <Share2 size={17} />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
        </div>
      </section>
    </main>
  );
}