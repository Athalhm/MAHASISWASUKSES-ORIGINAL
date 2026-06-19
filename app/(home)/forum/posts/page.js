"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, MessageCircle, Send, ThumbsUp, X } from "lucide-react";

export default function PostCommentPage() {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentText, setCommentText] = useState("");

  const fallbackPost = {
    id: 1,
    title: 'Bagaimana cara mendapat achievement "Legend"?',
    author: "Budi",
    time: "5 jam lalu",
    category: "Bantuan",
    content:
      "Saya sudah mencoba berbagai cara tapi belum berhasil mendapatkan achievement Legend. Ada yang bisa bantu? Saya sudah menyelesaikan banyak quest dan quiz tapi masih belum dapat badge Legend. Apakah ada syarat khusus atau quest tertentu yang harus diselesaikan?",
    likes: 24,
    comments: 8,
  };

  const fallbackComments = [
    {
      name: "Siti Aminah",
      time: "4 jam lalu",
      content:
        "Setahu saya untuk dapat achievement Legend, kamu harus menyelesaikan minimal 50 quiz dengan skor rata-rata di atas 90%. Selain itu, kamu juga harus aktif di forum dan ruang belajar.",
      likes: 12,
      initials: "SA",
      color: "bg-blue-500",
    },
    {
      name: "Ahmad Fauzi",
      time: "3 jam lalu",
      content:
        "Betul kata Siti! Plus kamu juga harus maintain streak minimal 30 hari berturut-turut. Aku baru dapat kemarin setelah 45 hari streak.",
      likes: 8,
      initials: "AF",
      color: "bg-purple-500",
    },
    {
      name: "Rina Wijaya",
      time: "2 jam lalu",
      content:
        "Jangan lupa juga harus bantu minimal 10 orang di forum dengan jawaban yang di-upvote minimal 5 kali. Itu salah satu requirement nya!",
      likes: 15,
      initials: "RW",
      color: "bg-green-500",
    },
    {
      name: "Dedi Kurniawan",
      time: "1 jam lalu",
      content:
        "Tips: Fokus dulu ke daily quest dan streak. Itu yang paling gampang dikerjain. Terus aktif bantu di forum, nanti pasti dapat kok!",
      likes: 6,
      initials: "DK",
      color: "bg-orange-500",
    },
    {
      name: "Lisa Putri",
      time: "30 menit lalu",
      content:
        "Aku dapat Legend setelah 2 bulan aktif. Kuncinya konsisten aja, jangan skip daily quest dan rajin bantu teman-teman di forum. Good luck!",
      likes: 10,
      initials: "LP",
      color: "bg-indigo-500",
    },
  ];

  useEffect(() => {
    fetchPostDetail();
  }, []);

  const fetchPostDetail = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/api/forum/posts/1", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        cache: "no-store",
      });

      if (!response.ok) throw new Error("API gagal merespons");

      const data = await response.json();

      setPost({
        id: data.id,
        title: data.title || fallbackPost.title,
        author: data.author || data.user?.name || "Pengguna",
        time: data.time || data.created_at || "Baru saja",
        category: data.category || "Bantuan",
        content: data.content || fallbackPost.content,
        likes: data.likes_count || data.likes || 0,
        comments: data.comments_count || data.comments?.length || 0,
      });

      setComments(
        Array.isArray(data.comments) && data.comments.length > 0
          ? data.comments.map((item) => ({
              name: item.author || item.user?.name || "Pengguna",
              time: item.time || item.created_at || "Baru saja",
              content: item.content || "-",
              likes: item.likes_count || item.likes || 0,
              initials:
                item.initials ||
                (item.author || item.user?.name || "PG")
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase(),
              color: "bg-blue-500",
            }))
          : fallbackComments
      );
    } catch (err) {
      setError("Data gagal dimuat. Menampilkan data fallback sementara.");
      setPost(fallbackPost);
      setComments(fallbackComments);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!commentText.trim()) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/api/forum/posts/${post.id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            content: commentText,
          }),
        }
      );

      if (!response.ok) throw new Error("Gagal mengirim komentar");

      setCommentText("");
      setShowCommentModal(false);
      fetchPostDetail();
    } catch (err) {
      const newComment = {
        name: "Anda",
        time: "Baru saja",
        content: commentText,
        likes: 0,
        initials: "AN",
        color: "bg-red-500",
      };

      setComments([newComment, ...comments]);
      setCommentText("");
      setShowCommentModal(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white px-4 py-10">
        <section className="mx-auto max-w-[880px]">
          <div className="mb-6 h-4 w-36 animate-pulse rounded bg-gray-200" />
          <div className="h-52 animate-pulse rounded-xl border border-gray-200 bg-gray-100" />
          <div className="mt-5 h-[520px] animate-pulse rounded-xl border border-gray-200 bg-gray-100" />
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-[880px]">
        <button
          onClick={() => window.history.back()}
          className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={14} />
          Kembali ke Forum
        </button>

        {error && (
          <div className="mb-4 rounded-lg border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-700">
            {error}
          </div>
        )}

        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff3046] text-white">
              <MessageCircle size={22} />
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
                    {post.title}
                  </h1>
                  <p className="mt-1 text-xs text-slate-500">
                    oleh {post.author} • {post.time}
                  </p>
                </div>

                <span className="rounded-full bg-pink-100 px-4 py-1.5 text-xs font-semibold text-pink-600">
                  {post.category}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                {post.content}
              </p>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-5 text-sm text-slate-600">
                  <button className="flex items-center gap-2 hover:text-[#ff3046]">
                    <ThumbsUp size={15} />
                    {post.likes}
                  </button>

                  <button className="flex items-center gap-2 hover:text-[#ff3046]">
                    <MessageCircle size={15} />
                    {post.comments} Komentar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        <section className="mt-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              {comments.length} Komentar
            </h2>

            <button
              onClick={() => setShowCommentModal(true)}
              className="rounded-xl bg-[#df2f2f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#c82727]"
            >
              Tulis Komentar
            </button>
          </div>

          <div className="space-y-6">
            {comments.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${item.color}`}
                >
                  {item.initials}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-bold text-slate-900">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      • {item.time}
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.content}
                  </p>

                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <ThumbsUp size={14} />
                    {item.likes}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      {showCommentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-[560px] rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Tulis Komentar
              </h2>

              <button
                onClick={() => setShowCommentModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-slate-500 hover:bg-gray-200"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-xs text-slate-500">Membalas:</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {post.title}
              </p>
            </div>

            <label className="mb-2 block text-sm font-bold text-slate-900">
              Komentar Anda <span className="text-red-500">*</span>
            </label>

            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value.slice(0, 500))}
              placeholder="Tulis komentar atau jawaban Anda di sini..."
              className="h-36 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-2 text-xs text-slate-400">
              {commentText.length}/500 karakter
            </p>

            <div className="mt-4 rounded-xl border border-blue-300 bg-blue-50 p-4 text-xs text-blue-700">
              <p className="font-bold">Tips Komentar yang Baik:</p>
              <p>• Berikan jawaban atau feedback yang konstruktif</p>
              <p>• Gunakan bahasa yang sopan dan menghormati</p>
              <p>• Jika memberikan saran, jelaskan alasannya</p>
              <p>• Hindari spam atau komentar yang tidak relevan</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowCommentModal(false)}
                className="rounded-xl bg-gray-100 py-3 text-sm font-bold text-slate-700 hover:bg-gray-200"
              >
                Batal
              </button>

              <button
                onClick={handleSubmitComment}
                disabled={!commentText.trim()}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#df2f2f] py-3 text-sm font-bold text-white hover:bg-[#c82727] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Send size={15} />
                Kirim Komentar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}