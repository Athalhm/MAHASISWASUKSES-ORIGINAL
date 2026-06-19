"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  RotateCcw,
  Star,
  Trophy,
  X,
  Zap,
} from "lucide-react";

export default function QuizPage() {
  const fallbackData = useMemo(
    () => ({
      subject: "Bahasa Inggris",
      title: "Structure & Grammar",
      currentQuestion: 1,
      totalQuestions: 5,
      duration: "10.00",
      progress: 20,
      question: 'Choose the correct form: "She ____ to the store yesterday."',
      options: [
        { key: "A", text: "go" },
        { key: "B", text: "goes" },
        { key: "C", text: "Went" },
        { key: "D", text: "going" },
      ],
      result: {
        score: 85,
        correct: 4,
        total: 5,
        xp: 150,
        status: "Lulus",
      },
    }),
    []
  );

  const [quizData, setQuizData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("A");
  const [showExitModal, setShowExitModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        setLoading(true);
        setError("");

        const token =
          typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const response = await fetch("/api/quiz/current", {
          method: "GET",
          cache: "no-store",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

        if (!response.ok) {
          throw new Error("Data quiz gagal dimuat.");
        }

        const data = await response.json();

        setQuizData({
          subject: data?.subject || fallbackData.subject,
          title: data?.title || fallbackData.title,
          currentQuestion: data?.currentQuestion || fallbackData.currentQuestion,
          totalQuestions: data?.totalQuestions || fallbackData.totalQuestions,
          duration: data?.duration || fallbackData.duration,
          progress: data?.progress || fallbackData.progress,
          question: data?.question || fallbackData.question,
          options: data?.options || fallbackData.options,
          result: data?.result || fallbackData.result,
        });
      } catch (err) {
        setError("Data quiz gagal dimuat. Menampilkan data fallback sementara.");
        setQuizData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchQuizData();
  }, [fallbackData]);

  const data = quizData || fallbackData;
  const isLastQuestion = data.currentQuestion === data.totalQuestions;

  return (
    <main className="min-h-screen bg-[#fff3f5] text-[#252525]">
      <section className="flex min-h-screen w-full flex-col">
        {/* HEADER */}
        <header className="bg-white px-5 py-8 sm:px-10 lg:px-[140px]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#ffccd3] px-3 py-1 text-xs font-semibold text-[#ff2539]">
                {loading ? "Memuat..." : data.subject}
              </span>

              <h1 className="text-base font-bold sm:text-lg">
                {loading ? "Memuat quiz..." : data.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="rounded-full p-1 text-[#555555] transition hover:bg-[#fff3f5] hover:text-[#ff2539]"
            >
              <X size={18} strokeWidth={2.3} />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-8 text-xs font-semibold text-[#555555]">
            <p>
              Soal {data.currentQuestion} dari {data.totalQuestions}
            </p>

            <div className="flex items-center gap-2">
              <Clock size={15} />
              <span>{data.duration}</span>
            </div>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#fde7eb]">
            <div
              className="h-full rounded-full bg-[#ff2539] transition-all duration-500"
              style={{ width: `${data.progress}%` }}
            />
          </div>

          {error && <p className="mt-3 text-xs text-red-500">{error}</p>}
        </header>

        {/* CONTENT */}
        <section className="flex flex-1 justify-center px-5 py-20 sm:px-8">
          {loading ? (
            <div className="mt-28 h-10 w-10 animate-spin rounded-full border-4 border-[#ffd5dc] border-t-[#ff2539]" />
          ) : (
            <div className="w-full max-w-[840px] space-y-16">
              {/* QUESTION CARD */}
              <div className="flex items-center gap-5 rounded-xl bg-white px-8 py-7 shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff2539] text-base font-bold text-white">
                  {data.currentQuestion}
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Pertanyaan
                  </p>
                  <p className="text-sm font-bold text-black sm:text-lg">
                    {data.question}
                  </p>
                </div>
              </div>

              {/* ANSWER OPTIONS */}
              <div className="space-y-9">
                {data.options.map((option) => {
                  const isSelected = selectedAnswer === option.key;

                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSelectedAnswer(option.key)}
                      className="flex w-full items-center gap-7 rounded-xl bg-white px-8 py-6 text-left shadow-md transition hover:scale-[1.01] hover:shadow-lg"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          isSelected
                            ? "bg-[#ff2539] text-white"
                            : "bg-[#cfcfcf] text-black"
                        }`}
                      >
                        {option.key}
                      </span>

                      <span className="text-base font-medium text-black sm:text-lg">
                        {option.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="flex h-[90px] items-center justify-between bg-white px-5 sm:px-10 lg:px-[160px]">
          <button
            type="button"
            disabled={data.currentQuestion === 1}
            className="hidden items-center gap-1 rounded-xl bg-[#d9d9d9] px-5 py-3 text-sm font-bold text-[#777777] transition hover:bg-[#cfcfcf] disabled:cursor-not-allowed disabled:opacity-0 sm:flex"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
            Sebelumnya
          </button>

          <div className="mx-auto flex items-center gap-3 sm:mx-0">
            {Array.from({ length: data.totalQuestions }).map((_, index) => {
              const isActive = index + 1 === data.currentQuestion;

              return (
                <span
                  key={index}
                  className={`h-2.5 w-2.5 rounded-full ${
                    isActive ? "bg-[#ff2539]" : "bg-[#d8d8d8]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              if (isLastQuestion) {
                setShowSubmitModal(true);
              }
            }}
            className="flex items-center gap-1 rounded-xl bg-[#ff2539] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e91f32]"
          >
            {isLastQuestion ? "Selesai" : "Selanjutnya"}
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </footer>
      </section>

      {/* EXIT MODAL */}
      {showExitModal && (
        <ConfirmModal
          title="Anda yakin ingin keluar dari quiz?"
          desc="Hasil pengerjaan tidak akan tersimpan jika anda keluar dari quiz"
          onCancel={() => setShowExitModal(false)}
          onConfirm={() => {
            window.location.href = "/dashboard";
          }}
        />
      )}

      {/* SUBMIT MODAL */}
      {showSubmitModal && (
        <ConfirmModal
          title="Anda yakin ingin menyelesaikan quiz?"
          desc="Cek kembali jawaban anda sebelum menyelesaikan quiz"
          onCancel={() => setShowSubmitModal(false)}
          onConfirm={() => {
            setShowSubmitModal(false);
            setShowResultModal(true);
          }}
        />
      )}

      {/* RESULT MODAL */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4">
          <div className="relative w-full max-w-[430px] overflow-hidden rounded-md bg-white shadow-xl">
            <button
              onClick={() => setShowResultModal(false)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/30 p-1 text-white"
            >
              <X size={18} />
            </button>

            <div className="bg-gradient-to-br from-[#ff1f35] to-[#990b17] px-8 pb-7 pt-5 text-center text-white">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/25">
                <Trophy size={30} />
              </div>

              <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded border border-white px-3 py-1 text-xs font-semibold">
                <Award size={13} />
                {data.result.status}
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                {data.result.score}
              </h2>
              <p className="mt-1 text-lg">
                {data.result.correct} / {data.result.total} Soal benar
              </p>
            </div>

            <div className="px-8 py-6 text-center">
              <h3 className="text-lg font-bold text-black">{data.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Selamat! Kamu telah menyelesaikan quiz ini dengan baik.
                <br />
                Pertahankan prestasimu!
              </p>

              <div className="mt-8 flex items-center justify-between rounded-lg border border-[#ff2539] bg-[#ffd1d6] px-4 py-3 text-left">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded bg-[#ff2539] text-white">
                    <Zap size={22} fill="white" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold">XP Diperoleh</p>
                    <p className="text-xs font-bold text-black">
                      +{data.result.xp} XP
                    </p>
                  </div>
                </div>

                <Star size={20} className="text-yellow-500" fill="currentColor" />
              </div>

              <div className="mt-8 space-y-3 border-t border-gray-200 pt-8">
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff2539] px-5 py-3 text-sm font-bold text-white">
                  Lanjut ke Quiz Lain
                  <ChevronRight size={18} />
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#08ad72] px-5 py-3 text-sm font-bold text-white">
                  <Download size={17} />
                  Download Sertifikat
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#ff2539] bg-white px-5 py-3 text-sm font-bold text-black">
                  <RotateCcw size={17} />
                  Ulangi Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ConfirmModal({ title, desc, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4">
      <div className="w-full max-w-xl rounded-2xl border border-[#ff2539] bg-white px-8 py-16 text-center shadow-xl">
        <h2 className="text-xl font-bold text-black sm:text-2xl">{title}</h2>
        <p className="mt-2 text-sm font-medium text-black">{desc}</p>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={onCancel}
            className="w-28 rounded-md border border-[#ff2539] py-2 text-sm font-semibold text-black"
          >
            Tidak
          </button>

          <button
            onClick={onConfirm}
            className="w-28 rounded-md bg-[#ff2539] py-2 text-sm font-semibold text-white"
          >
            Ya
          </button>
        </div>
      </div>
    </div>
  );
}