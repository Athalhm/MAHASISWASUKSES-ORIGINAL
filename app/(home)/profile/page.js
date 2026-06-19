"use client";

import { useEffect, useState } from "react";
import {
  Edit3,
  Trophy,
  Zap,
  Users,
  Star,
  Share2,
  RefreshCcw,
} from "lucide-react";

export default function ProfilePage() {
  const fallbackData = {
    username: "azhar_susanto",
    bio: "Mahasiswa Teknik Informatika yang passionate dalam web development dan UI/UX design.",
    initials: "AS",
    level: 12,
    totalXp: 2450,
    maxXp: 4000,
    friendsCount: 6,
    achievementOpen: 8,
    achievementTotal: 15,
  };

  const [profile, setProfile] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const achievements = [
    ["🎯", "First Step", "Selesaikan quest pertama Anda", "+100 XP", "from-orange-400 to-red-500"],
    ["💬", "Community Helper", "Posting 10 komentar di forum", "+150 XP", "from-pink-400 to-rose-500"],
    ["⭐", "Week Warrior", "Login selama 7 hari berturut-turut", "+200 XP", "from-yellow-400 to-orange-500"],
    ["🏆", "Quest Master", "Selesaikan 50 quest dalam sebulan", "+300 XP", "from-purple-400 to-pink-500"],
    ["🌟", "Social Star", "Dapatkan 50 likes di forum", "+250 XP", "from-blue-400 to-purple-500"],
    ["⚡", "Speedrunner", "Selesaikan 10 quest dalam 1 hari", "+200 XP", "from-green-400 to-emerald-500"],
    ["📚", "Knowledge Seeker", "Baca 20 artikel pembelajaran", "+180 XP", "from-indigo-400 to-blue-500"],
    ["💎", "Top Contributor", "Jawab 30 pertanyaan di forum", "+350 XP", "from-cyan-400 to-blue-500"],
  ];

  const friends = [
    ["👩🏻", "Sarah Johnson", 15, 5200, true],
    ["👨🏻", "Mike Chen", 10, 3100, true],
    ["👨🏽", "Alex Rivera", 18, 7500, false],
    ["👱🏻‍♀️", "Emma Davis", 14, 4800, true],
    ["👨🏻", "Ryan Park", 11, 3600, false],
    ["👩🏻", "Lisa Wong", 16, 6200, true],
  ];

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch("/api/v1/profile", {
        method: "GET",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      if (!response.ok) throw new Error("API gagal");

      const data = await response.json();

      setProfile({
        ...fallbackData,
        ...data,
      });
    } catch {
      setError("Data profile gagal dimuat. Menampilkan data fallback sementara.");
      setProfile(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const progress = Math.min(
    Math.round((profile.totalXp / profile.maxXp) * 100),
    100
  );

  return (
    <main className="min-h-screen bg-white px-6 py-5 sm:px-8">
      <section className="mx-auto max-w-[1440px]">
        <div className="mb-7">
          <h1 className="text-[22px] font-bold text-gray-900">Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Informasi akun dan statistik Anda
          </p>
        </div>

        {error && (
          <div className="mb-5 flex max-w-xl items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
            <p>{error}</p>
            <button
              onClick={fetchProfile}
              className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold"
            >
              <RefreshCcw size={13} />
              Coba lagi
            </button>
          </div>
        )}

        {loading ? (
          <div className="h-[360px] animate-pulse rounded-2xl bg-gray-100" />
        ) : (
          <>
            <div className="rounded-2xl border border-gray-200 bg-white px-7 py-7 shadow-sm">
              <div className="flex items-start justify-between gap-5">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="flex h-[92px] w-[92px] items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 text-3xl font-bold text-white shadow-lg">
                      {profile.initials}
                    </div>
                    <div className="absolute -bottom-2 -right-2 flex h-10 w-10 flex-col items-center justify-center rounded-xl border-2 border-white bg-red-500 text-white shadow-md">
                      <span className="text-[9px] font-semibold leading-none">Lv</span>
                      <span className="text-sm font-bold leading-none">{profile.level}</span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">
                      {profile.username}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">{profile.bio}</p>
                  </div>
                </div>

                <button className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200">
                  <Edit3 size={15} />
                  Edit Profile
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard icon={<Star size={16} />} label="Level" value={profile.level} color="red" />
                <StatCard icon={<Zap size={16} />} label="Total XP" value={profile.totalXp} color="orange" />
                <StatCard icon={<Users size={16} />} label="Teman" value={profile.friendsCount} color="blue" />
                <StatCard
                  icon={<Trophy size={16} />}
                  label="Achievement"
                  value={`${profile.achievementOpen}/${profile.achievementTotal}`}
                  color="purple"
                />
              </div>

              <div className="mt-7 border-t border-gray-100 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Progress ke Level 13
                  </h3>
                  <div className="rounded-full bg-orange-50 px-3 py-1.5 text-sm font-bold text-gray-900">
                    ⚡ {profile.totalXp} / {profile.maxXp} XP
                  </div>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  🎯 {profile.maxXp - profile.totalXp} XP lagi untuk naik level!
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_430px]">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                      <Trophy size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Achievement Terbuka
                    </h3>
                  </div>

                  <span className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-500">
                    8 / 15
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {achievements.map(([icon, title, desc, xp, color]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-gray-200 bg-white p-4 text-center"
                    >
                      <div
                        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-2xl text-white`}
                      >
                        {icon}
                      </div>

                      <h4 className="mt-4 text-sm font-bold text-gray-900">
                        {title}
                      </h4>
                      <p className="mt-2 line-clamp-1 text-xs text-gray-500">
                        {desc}
                      </p>

                      <div className="mt-5 rounded-lg bg-orange-50 py-2 text-xs font-bold text-red-500">
                        ⚡ {xp}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
                    <Users size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Teman (6)
                  </h3>
                </div>

                <button className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700">
                  <Users size={15} />
                  Tambah Teman Baru
                </button>

                <div className="space-y-3">
                  {friends.map(([avatar, name, level, xp, online]) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-3"
                    >
                      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-xl">
                        {avatar}
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
                            online ? "bg-green-500" : "bg-gray-400"
                          }`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-sm font-bold text-gray-900">
                          {name}
                        </h4>
                        <div className="mt-1 flex items-center gap-2 text-[11px] font-bold">
                          <span className="rounded-full bg-red-50 px-2 py-1 text-red-500">
                            ☆ Lv {level}
                          </span>
                          <span className="rounded-full bg-orange-50 px-2 py-1 text-orange-500">
                            ⚡ {xp}
                          </span>
                        </div>
                      </div>

                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-500">
                        <Share2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function StatCard({ icon, label, value, color }) {
  const styles = {
    red: "from-red-50 to-orange-50 bg-red-500",
    orange: "from-orange-50 to-yellow-50 bg-orange-500",
    blue: "from-blue-50 to-cyan-50 bg-blue-500",
    purple: "from-purple-50 to-pink-50 bg-purple-500",
  };

  const [gradient, bg] = styles[color].split(" bg-");

  return (
    <div
      className={`rounded-xl border border-gray-100 bg-gradient-to-br ${gradient} px-4 py-4`}
    >
      <div className="mb-3 flex items-center gap-2">
        <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-${bg} text-white`}>
          {icon}
        </div>
        <p className="text-xs font-medium text-gray-500">{label}</p>
      </div>

      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}