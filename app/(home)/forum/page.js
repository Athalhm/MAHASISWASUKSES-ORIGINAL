"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  AlertCircle,
  MessageCircle,
  ThumbsUp,
  X,
} from "lucide-react";

export default function Page() {
  const categoryTabs = useMemo(
    () => ["Semua", "Umum", "Tips & Trik", "Bantuan", "Ruang Belajar"],
    []
  );

  const postCategories = useMemo(
    () => ["Umum", "Tips & Trik", "Bantuan", "Ruang Belajar"],
    []
  );

  const fallbackForumData = useMemo(
    () => ({
      title: "Forum Community",
      subtitle: "Diskusi dan berbagi dengan komunitas",
      latestPosts: [
        {
          id: 1,
          title: "Tips Menyelesaikan Daily Quest dengan Cepat",
          author: "Ahmad",
          createdAt: "2 jam lalu",
          excerpt:
            "Berikut adalah beberapa tips yang bisa membantu kalian menyelesaikan daily quest dengan lebih efisien...",
          category: "Tips & Trik",
          likes: 24,
          comments: 8,
        },
        {
          id: 2,
          title: 'Bagaimana cara mendapat achievement "Legend"?',
          author: "Budi",
          createdAt: "5 jam lalu",
          excerpt:
            "Saya sudah mencoba berbagai cara tapi belum berhasil mendapatkan achievement Legend. Ada yang bisa bantu?",
          category: "Bantuan",
          likes: 24,
          comments: 8,
        },
        {
          id: 3,
          title: "Komunitas yang Luar Biasa!",
          author: "Siti",
          createdAt: "1 hari lalu",
          excerpt:
            "Terima kasih kepada semua yang telah membantu saya selama ini. Komunitas ini sangat supportif!",
          category: "Umum",
          likes: 24,
          comments: 8,
        },
      ],
    }),
    []
  );

  const initialForm = {
    title: "",
    category: "Umum",
    content: "",
  };

  const [forumData, setForumData] = useState(fallbackForumData);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Semua");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [postForm, setPostForm] = useState(initialForm);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fetchForumData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await fetch("/api/forum", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Gagal mengambil data forum.");
      }

      const result = await response.json();

      setForumData({
        title: result?.title || fallbackForumData.title,
        subtitle: result?.subtitle || fallbackForumData.subtitle,
        latestPosts:
          Array.isArray(result?.latestPosts) && result.latestPosts.length > 0
            ? result.latestPosts.map((post, index) => ({
                id: post?.id || Date.now() + index,
                title: post?.title || "Tanpa Judul",
                author: post?.author || "Anonim",
                createdAt: post?.createdAt || "Baru saja",
                excerpt:
                  post?.excerpt ||
                  post?.content ||
                  "Belum ada deskripsi postingan.",
                category: post?.category || "Umum",
                likes: Number(post?.likes || 0),
                comments: Number(post?.comments || 0),
              }))
            : fallbackForumData.latestPosts,
      });

      setIsUsingFallback(false);
    } catch (error) {
      setForumData(fallbackForumData);
      setIsUsingFallback(true);
      setErrorMessage(
        "Data forum gagal dimuat. Menampilkan data fallback sementara."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForumData();
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "Semua") return forumData.latestPosts;

    return forumData.latestPosts.filter(
      (post) =>
        (post?.category || "").toLowerCase() === activeCategory.toLowerCase()
    );
  }, [forumData.latestPosts, activeCategory]);

  const handleChangeForm = (field, value) => {
    setPostForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const openModal = () => {
    setSubmitError("");
    setPostForm(initialForm);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (submitLoading) return;
    setIsModalOpen(false);
    setSubmitError("");
    setPostForm(initialForm);
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();

    if (!postForm.title.trim() || !postForm.content.trim()) {
      setSubmitError("Judul tugas dan isi postingan wajib diisi.");
      return;
    }

    try {
      setSubmitLoading(true);
      setSubmitError("");

      const payload = {
        title: postForm.title.trim(),
        category: postForm.category,
        content: postForm.content.trim(),
      };

      const response = await fetch("/api/forum", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan postingan.");
      }

      const result = await response.json();

      const newPost = {
        id: result?.id || Date.now(),
        title: result?.title || payload.title,
        author: result?.author || "Anda",
        createdAt: result?.createdAt || "Baru saja",
        excerpt: result?.excerpt || result?.content || payload.content,
        category: result?.category || payload.category,
        likes: Number(result?.likes || 0),
        comments: Number(result?.comments || 0),
      };

      setForumData((prev) => ({
        ...prev,
        latestPosts: [newPost, ...prev.latestPosts],
      }));

      setIsModalOpen(false);
      setPostForm(initialForm);
    } catch (error) {
      const optimisticPost = {
        id: Date.now(),
        title: postForm.title.trim(),
        author: "Anda",
        createdAt: "Baru saja",
        excerpt: postForm.content.trim(),
        category: postForm.category,
        likes: 0,
        comments: 0,
      };

      setForumData((prev) => ({
        ...prev,
        latestPosts: [optimisticPost, ...prev.latestPosts],
      }));

      setIsModalOpen(false);
      setPostForm(initialForm);
      setSubmitError("");
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderSkeleton = () => {
    return [...Array(3)].map((_, index) => (
      <div
        key={index}
        className="rounded-[18px] border border-[#e9e9e9] bg-white px-6 py-5 shadow-[0_3px_8px_rgba(0,0,0,0.12)]"
      >
        <div className="flex gap-4">
          <div className="h-12 w-12 animate-pulse rounded-full bg-gray-200" />
          <div className="flex-1">
            <div className="h-5 w-72 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-4 w-40 animate-pulse rounded bg-gray-100" />
            <div className="mt-4 h-4 w-full animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-gray-100" />
            <div className="mt-5 h-4 w-36 animate-pulse rounded bg-gray-100" />
          </div>
        </div>
      </div>
    ));
  };

  return (
    <>
      <main className="min-h-screen bg-[#f3f3f3] px-4 py-6 sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-[1400px]">
          <div className="rounded-[24px] p-2 sm:p-4">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                {loading ? (
                  <div className="space-y-3">
                    <div className="h-8 w-60 animate-pulse rounded-md bg-gray-300" />
                    <div className="h-5 w-72 animate-pulse rounded-md bg-gray-200" />
                  </div>
                ) : (
                  <>
                    <h1 className="text-[26px] font-semibold tracking-tight text-[#111111]">
                      {forumData.title}
                    </h1>
                    <p className="mt-3 text-[15px] text-[#5d5d5d]">
                      {forumData.subtitle}
                    </p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={openModal}
                className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#ff1f25] px-6 text-sm font-medium text-white shadow-[0_4px_10px_rgba(0,0,0,0.16)] transition hover:bg-[#e91b22] sm:w-auto sm:min-w-[230px]"
              >
                <Plus size={18} strokeWidth={2.3} />
                Buat Postingan
              </button>
            </div>

            {errorMessage && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#fecaca] bg-[#fff1f2] px-4 py-3 text-sm text-[#b42318]">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="mt-10 overflow-x-auto">
              <div className="flex min-w-max items-center gap-3">
                {categoryTabs.map((tab) => {
                  const isActive = activeCategory === tab;

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveCategory(tab)}
                      className={`h-[34px] rounded-[6px] px-4 text-sm font-medium shadow-[0_3px_6px_rgba(0,0,0,0.14)] transition ${
                        isActive
                          ? "bg-[#ff1f25] text-white"
                          : "border border-[#e3e3e3] bg-white text-[#333333] hover:bg-[#fafafa]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 space-y-12">
              {loading ? (
                renderSkeleton()
              ) : filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="rounded-[18px] border border-[#e9e9e9] bg-white px-6 py-5 shadow-[0_3px_8px_rgba(0,0,0,0.16)]"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                      <div className="flex min-w-0 flex-1 gap-4">
                        <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#ff2d2d] to-[#d50000] text-white">
                          <MessageCircle size={19} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h2 className="truncate text-[18px] font-semibold text-[#111111] sm:text-[20px]">
                            {post.title}
                          </h2>

                          <p className="mt-2 text-sm text-[#6b6b6b]">
                            oleh {post.author} • {post.createdAt}
                          </p>

                          <p className="mt-2 text-[15px] leading-7 text-[#2f2f2f]">
                            {post.excerpt}
                          </p>

                          <div className="mt-6 flex flex-wrap items-center gap-8 text-sm text-[#555555]">
                            <div className="flex items-center gap-2">
                              <ThumbsUp size={16} strokeWidth={1.9} />
                              <span>{post.likes}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <MessageCircle size={16} strokeWidth={1.9} />
                              <span>{post.comments} Komentar</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="sm:pl-4">
                        <span className="inline-flex rounded-full bg-[#f3b7b9] px-4 py-2 text-xs font-medium text-[#ff2d2d] shadow-[0_3px_6px_rgba(0,0,0,0.12)]">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[18px] border border-dashed border-[#d8d8d8] bg-white px-6 py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1f2] text-[#ff1d25]">
                    <MessageCircle size={28} />
                  </div>
                  <h4 className="mt-5 text-lg font-semibold text-[#111111]">
                    Belum ada postingan
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#6b7280]">
                    Belum ada postingan pada kategori{" "}
                    <span className="font-medium text-[#111111]">
                      {activeCategory}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={openModal}
                    className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ff1d25] px-5 text-sm font-medium text-white shadow-[0_6px_14px_rgba(0,0,0,0.12)] transition hover:bg-[#e61720]"
                  >
                    <Plus size={17} />
                    Buat Postingan
                  </button>
                </div>
              )}
            </div>

            {isUsingFallback && (
              <div className="mt-6 rounded-xl bg-[#fff7ed] px-4 py-3 text-xs text-[#9a3412]">
                Menampilkan data fallback sementara karena API belum tersedia
                atau sedang bermasalah.
              </div>
            )}
          </div>
        </section>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6">
          <div className="relative w-full max-w-[680px] rounded-[18px] bg-white px-5 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:px-8 sm:py-8">
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#666666] transition hover:bg-[#f5f5f5] hover:text-[#111111]"
            >
              <X size={18} />
            </button>

            <div className="text-center">
              <h2 className="text-[28px] font-bold tracking-tight text-[#111111]">
                Posting forum
              </h2>
              <p className="mt-2 text-[16px] text-[#8a8a8a]">
                Isi detail postingan mu
              </p>
            </div>

            <form onSubmit={handleSubmitPost} className="mt-8">
              <div>
                <label className="mb-3 block text-[16px] font-semibold text-[#111111]">
                  Judul Tugas
                </label>
                <input
                  type="text"
                  value={postForm.title}
                  onChange={(e) => handleChangeForm("title", e.target.value)}
                  placeholder="Contoh : Tugas besar algoritma pemograman"
                  className="h-12 w-full rounded-[10px] border border-[#d7d7d7] bg-white px-4 text-sm text-[#111111] outline-none transition placeholder:text-[#9b9b9b] focus:border-[#ff1d25]"
                />
              </div>

              <div className="mt-6">
                <label className="mb-4 block text-[16px] font-semibold text-[#111111]">
                  Kategori
                </label>

                <div className="flex flex-wrap gap-3">
                  {postCategories.map((category) => {
                    const isSelected = postForm.category === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleChangeForm("category", category)}
                        className={`min-w-[118px] rounded-full border px-5 py-3 text-sm font-medium transition ${
                          isSelected
                            ? "border-[#ff1d25] bg-[#ff1d25] text-white"
                            : "border-[#cfcfcf] bg-white text-[#222222] hover:bg-[#fafafa]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-3 block text-[16px] font-semibold text-[#111111]">
                  Isi postingan
                </label>
                <textarea
                  value={postForm.content}
                  onChange={(e) => handleChangeForm("content", e.target.value)}
                  placeholder="Catatan Tambahan"
                  rows={5}
                  className="w-full resize-none rounded-[10px] border border-[#d7d7d7] bg-white px-4 py-3 text-sm text-[#111111] outline-none transition placeholder:text-[#9b9b9b] focus:border-[#ff1d25]"
                />
              </div>

              {submitError && (
                <div className="mt-4 rounded-xl border border-[#fecaca] bg-[#fff1f2] px-4 py-3 text-sm text-[#b42318]">
                  {submitError}
                </div>
              )}

              <div className="mt-10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitLoading}
                  className="inline-flex h-11 min-w-[112px] items-center justify-center rounded-[8px] bg-[#6c6c6c] px-6 text-sm font-semibold text-white transition hover:bg-[#5d5d5d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={submitLoading}
                  className="inline-flex h-11 min-w-[112px] items-center justify-center rounded-[8px] bg-[#ff1d25] px-6 text-sm font-semibold text-white transition hover:bg-[#e61720] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitLoading ? "Menyimpan..." : "Tambah"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}