'use client';

import { useEffect, useState } from 'react';
import {
  BookOpen,
  Award,
  Flame,
  Play,
  Clock3,
  Timer,
  Download,
  CheckCircle2,
} from 'lucide-react';

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState('quiz');

  const [progress, setProgress] = useState({
    completed: 1,
    total: 4,
  });

  const recommendedQuiz = {
    category: 'Bahasa Inggris',
    title: 'Structure & Grammar',
    duration: 42,
    difficulty: 'Medium',
  };

  const quizList = [
    {
      id: 1,
      category: 'algoritma Pemograman',
      title: 'Algoritma Dasar',
      duration: 42,
      xp: 150,
      difficulty: 'Medium',
      status: 'completed',
    },
    {
      id: 2,
      category: 'Bahasa Inggris',
      title: 'Structure & Grammar',
      duration: 42,
      xp: 150,
      difficulty: 'Medium',
      status: 'not_started',
    },
    {
      id: 3,
      category: 'Logika Matematika',
      title: 'Logika matematika Dasar',
      duration: 42,
      xp: 150,
      difficulty: 'Medium',
      status: 'not_started',
    },
    {
      id: 4,
      category: 'Calculus',
      title: 'Calculus Dasar',
      duration: 42,
      xp: 150,
      difficulty: 'Medium',
      status: 'not_started',
    },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // contoh fetch API
        // const res = await fetch('/api/v1/quiz/progress');
        // const data = await res.json();

        await new Promise((resolve) =>
          setTimeout(resolve, 800)
        );

        setProgress({
          completed: 1,
          total: 4,
        });
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f5f5f5] p-6 md:p-8">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-40 rounded-3xl bg-white shadow" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f5f5]">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold">
            Gagal memuat data.
          </h2>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-red-500 px-5 py-2 text-white"
          >
            Coba Lagi
          </button>
        </div>
      </main>
    );
  }

  const percentage =
    (progress.completed / progress.total) * 100;

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Progress Card */}
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Quiz & Latihan
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Kerjakan quiz dapatkan sertifikat dan XP
              </p>
            </div>

            <p className="font-semibold text-gray-700">
              {progress.completed} / {progress.total}{' '}
              Quiz Selesai
            </p>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 transition-all duration-700"
              style={{
                width: `${percentage}%`,
              }}
            />
          </div>
        </section>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3">
          {[
            {
              value: 'quiz',
              label: 'Quiz',
            },
            {
              value: 'daily',
              label: 'Quest Harian',
            },
            {
              value: 'weekly',
              label: 'Quest Mingguan',
            },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() =>
                setActiveTab(tab.value)
              }
              className={`rounded-lg px-5 py-2 text-sm font-medium shadow-md transition
              ${
                activeTab === tab.value
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-red-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* QUIZ TAB */}
        {activeTab === 'quiz' && (
          <section className="space-y-8">
            {/* Recommendation */}
            <div>
              <div className="mb-5 flex items-center gap-2">
                <Flame
                  size={18}
                  className="fill-red-500 text-red-500"
                />

                <h2 className="text-lg font-bold text-gray-900">
                  Rekomendasi Untuk Kamu
                </h2>
              </div>

              <div className="rounded-3xl bg-gradient-to-r from-red-500 via-red-600 to-red-900 p-6 text-white shadow-lg">
                <p className="text-sm text-red-100">
                  {recommendedQuiz.category}
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  {recommendedQuiz.title}
                </h3>

                <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
                  <span>
                    {recommendedQuiz.duration} Menit
                  </span>

                  <span>★</span>

                  <span>
                    {recommendedQuiz.duration} Menit
                  </span>

                  <span className="rounded-full bg-white/20 px-3 py-1">
                    {recommendedQuiz.difficulty}
                  </span>
                </div>

                <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-4 font-semibold text-red-600 transition hover:bg-gray-100">
                  Mulai Quiz
                  <Play
                    size={16}
                    fill="currentColor"
                  />
                </button>

                <Clock3
                  size={14}
                  className="mt-4 text-red-100"
                />
              </div>
            </div>

            {/* Semua Quiz */}
            <section>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Semua Quiz
              </h2>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {quizList.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span className="text-xs text-gray-400">
                        {quiz.category}
                      </span>

                      {quiz.status ===
                      'completed' ? (
                        <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-[11px] font-medium text-green-700">
                          <CheckCircle2 size={12} />
                          Selesai
                        </span>
                      ) : (
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-medium text-orange-700">
                          Belum Mulai
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {quiz.title}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Selesaikan Quiz untuk
                      membuka sertifikat
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Timer size={12} />
                        {quiz.duration} Menit
                      </div>

                      <div>
                        ⭐ {quiz.xp} XP
                      </div>

                      <span className="rounded-full bg-orange-100 px-2 py-1 text-orange-700">
                        {quiz.difficulty}
                      </span>
                    </div>

                    <div className="my-5 h-px bg-gray-200" />

                    {quiz.status ===
                    'completed' ? (
                      <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
                        <Download size={16} />
                        Download Sertifikat
                      </button>
                    ) : (
                      <button className="w-full rounded-lg bg-red-500 py-3 text-sm font-semibold text-white transition hover:bg-red-600">
                        Mulai Quiz
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </section>
        )}

        {/* QUEST HARIAN */}
        {activeTab === 'daily' && (
          <div className="rounded-3xl bg-gradient-to-r from-red-500 via-red-600 to-red-900 p-8 text-white shadow-lg">
            <h2 className="text-3xl font-bold">
              Quest Hari Ini
            </h2>

            <p className="mt-2 text-red-100">
              Selesaikan quest untuk mendapatkan
              XP dan reward!
            </p>

            <div className="mt-8 flex gap-16">
              <div>
                <p className="text-red-100">
                  Total Quest
                </p>

                <h3 className="mt-2 text-4xl font-bold">
                  3
                </h3>
              </div>

              <div>
                <p className="text-red-100">
                  Selesai
                </p>

                <h3 className="mt-2 text-4xl font-bold">
                  1
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* QUEST MINGGUAN */}
        {activeTab === 'weekly' && (
          <div className="rounded-3xl bg-gradient-to-r from-red-500 via-red-600 to-red-900 p-8 text-white shadow-lg">
            <h2 className="text-3xl font-bold">
              Quest Minggu Ini
            </h2>

            <p className="mt-2 text-red-100">
              Selesaikan quest untuk mendapatkan
              XP dan reward!
            </p>

            <div className="mt-8 flex gap-16">
              <div>
                <p className="text-red-100">
                  Total Quest
                </p>

                <h3 className="mt-2 text-4xl font-bold">
                  2
                </h3>
              </div>

              <div>
                <p className="text-red-100">
                  Selesai
                </p>

                <h3 className="mt-2 text-4xl font-bold">
                  1
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}