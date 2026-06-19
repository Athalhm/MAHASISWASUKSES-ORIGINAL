"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Info,
  Users,
  Circle,
  Heart,
  Reply,
  Smile,
  Paperclip,
  Send,
} from "lucide-react";

export default function RoomChatPage() {
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackRoom = {
    title: "Study Group: Persiapan UTS Algoritma",
    participants: 18,
    maxParticipants: 25,
    status: "Active",
  };

  const chats = [
    {
      name: "Siti Aminah",
      role: "Admin",
      time: "08:30",
      avatar: "SA",
      color: "bg-blue-500",
      message:
        "Halo semuanya! Selamat datang di study group persiapan UTS Algoritma. Yuk kita mulai dengan membahas materi sorting algorithms dulu",
      likes: 8,
      replies: 2,
    },
    {
      name: "Budi Santoso",
      time: "08:35",
      avatar: "BS",
      color: "bg-red-500",
      message:
        "Sip kak! Aku masih bingung di bubble sort sama quick sort nih. Bisa dijelasin bedanya ga?",
      likes: 3,
    },
    {
      name: "Anda",
      time: "08:40",
      message:
        "Bubble sort itu lebih simple tapi lambat O(n²), sedangkan quick sort lebih cepat dengan average O(n log n). Quick sort pakai teknik divide and conquer",
      likes: 12,
      replies: 1,
      isMe: true,
    },
    {
      name: "Ahmad Fauzi",
      time: "08:45",
      avatar: "AF",
      color: "bg-purple-500",
      message:
        "Betul tuh! Kalau mau lebih paham, coba praktek coding langsung. Aku punya referensi bagus nih, mau aku share link nya?",
      likes: 5,
    },
    {
      name: "Rina Wijaya",
      time: "08:50",
      avatar: "RW",
      color: "bg-green-500",
      message: "Yes please! Share dong kak 🙏",
      likes: 2,
    },
    {
      name: "Ahmad Fauzi",
      time: "08:52",
      avatar: "AF",
      color: "bg-purple-500",
      message:
        "https://visualgo.net/en/sorting - ini website interaktif buat visualisasi sorting algorithms. Sangat membantu!",
      likes: 15,
      replies: 3,
    },
    {
      name: "Siti Aminah",
      role: "Admin",
      time: "09:00",
      avatar: "SA",
      color: "bg-blue-500",
      message:
        "Wah thanks Ahmad! Btw besok kita lanjut bahas graph algorithms ya. Siapkan pertanyaan kalian! 📚",
      likes: 6,
    },
  ];

  useEffect(() => {
    fetchRoomData();
  }, []);

  async function fetchRoomData() {
    try {
      setLoading(true);
      setError("");

      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await fetch("/api/v1/community/room/detail", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        cache: "no-store",
      });

      if (!res.ok) throw new Error("Gagal memuat data room");

      const data = await res.json();

      setRoom({
        title: data?.title || fallbackRoom.title,
        participants: data?.participants_count ?? fallbackRoom.participants,
        maxParticipants: data?.max_participants ?? fallbackRoom.maxParticipants,
        status: data?.status || fallbackRoom.status,
      });
    } catch (err) {
      setRoom(fallbackRoom);
      setError("Data room gagal dimuat. Menampilkan data fallback sementara.");
    } finally {
      setLoading(false);
    }
  }

  function handleSendMessage() {
    if (!message.trim()) return;
    console.log("Pesan dikirim:", message);
    setMessage("");
  }

  const currentRoom = room || fallbackRoom;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto flex min-h-screen w-full max-w-[1536px] flex-col px-6 pt-8 sm:px-10 md:px-14 lg:px-16">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
            >
              <ArrowLeft size={18} />
            </button>

            <div>
              {loading ? (
                <>
                  <div className="h-4 w-60 animate-pulse rounded bg-slate-200" />
                  <div className="mt-2 h-3 w-36 animate-pulse rounded bg-slate-100" />
                </>
              ) : (
                <>
                  <h1 className="text-[13px] font-bold text-slate-950 sm:text-sm">
                    {currentRoom.title}
                  </h1>

                  <div className="mt-1 flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
                    <span className="flex items-center gap-1">
                      <Users size={11} />
                      {currentRoom.participants}/{currentRoom.maxParticipants} peserta
                    </span>

                    <span className="text-slate-300">●</span>

                    <span className="flex items-center gap-1 text-emerald-600">
                      <Circle size={7} fill="currentColor" />
                      {currentRoom.status}
                    </span>
                  </div>
                </>
              )}

              {error && (
                <p className="mt-1 text-[10px] text-amber-600">{error}</p>
              )}
            </div>
          </div>

          <button className="flex h-9 items-center gap-1.5 rounded-xl bg-slate-100 px-4 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-200">
            <Info size={14} />
            Info & Pengaturan
          </button>
        </div>

        {/* CHAT AREA */}
        <div className="mt-10 flex-1 bg-slate-50 px-4 py-6 sm:px-10 md:px-24 lg:px-36">
          <div className="flex flex-col gap-6 pb-28">
            {chats.map((chat, index) => (
              <div
                key={index}
                className={`flex ${
                  chat.isMe ? "justify-end" : "items-start gap-4"
                }`}
              >
                {!chat.isMe && (
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${chat.color}`}
                  >
                    {chat.avatar}
                  </div>
                )}

                <div className={chat.isMe ? "w-full max-w-[760px]" : "flex-1"}>
                  <div
                    className={`mb-2 flex items-center gap-1.5 ${
                      chat.isMe ? "justify-end" : ""
                    }`}
                  >
                    {!chat.isMe && (
                      <>
                        <h3 className="text-xs font-bold text-slate-950">
                          {chat.name}
                        </h3>

                        {chat.role && (
                          <span className="rounded-md bg-red-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
                            {chat.role}
                          </span>
                        )}
                      </>
                    )}

                    <span className="text-[10px] font-medium text-slate-400">
                      {chat.time}
                    </span>

                    {chat.isMe && (
                      <span className="text-[10px] font-bold text-slate-800">
                        Anda
                      </span>
                    )}
                  </div>

                  <div
                    className={`rounded-xl px-4 py-3 shadow-sm ${
                      chat.isMe
                        ? "ml-auto bg-red-500 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <p className="text-xs leading-relaxed">{chat.message}</p>
                  </div>

                  <div
                    className={`mt-2 flex items-center gap-3 text-[10px] text-slate-500 ${
                      chat.isMe ? "justify-end" : ""
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Heart size={11} />
                      {chat.likes}
                    </span>

                    {chat.replies > 0 && (
                      <span className="flex items-center gap-1">
                        <Reply size={11} />
                        {chat.replies} balasan
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* TYPING INDICATOR */}
            <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
              </div>
              <span>Budi sedang mengetik...</span>
            </div>
          </div>
        </div>
      </section>

      {/* INPUT CHAT */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white px-4 py-4">
        <div className="mx-auto flex max-w-[1100px] items-center gap-3">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200">
            <Smile size={18} />
          </button>

          <div className="flex h-10 flex-1 items-center rounded-xl bg-slate-100 px-4">
            <input
              type="text"
              placeholder="Tulis pesan..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage();
              }}
              className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            />

            <button className="ml-2 text-slate-500 transition hover:text-slate-700">
              <Paperclip size={16} />
            </button>
          </div>

          <button
            onClick={handleSendMessage}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-500 transition hover:bg-red-500 hover:text-white active:scale-95"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}