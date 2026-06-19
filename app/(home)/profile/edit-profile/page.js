"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Save,
  RefreshCcw,
  AlertCircle,
  User,
  Mail,
  Lock,
} from "lucide-react";

export default function EditProfilePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fallbackProfile = {
    name: "Azhar Susanto",
    email: "Azharsusanto@gmail.com",
    newPassword: "",
    confirmPassword: "",
  };

  const [form, setForm] = useState(fallbackProfile);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await fetch("/api/v1/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        cache: "no-store",
      });

      if (!res.ok) throw new Error("Gagal memuat profil");

      const data = await res.json();

      setForm({
        name: data.name || "",
        email: data.email || "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError("Data profil gagal dimuat. Menampilkan data fallback sementara.");
      setForm(fallbackProfile);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem("token");

      const payload = {
        name: form.name,
        email: form.email,
        ...(form.newPassword
          ? {
              password: form.newPassword,
              password_confirmation: form.confirmPassword,
            }
          : {}),
      };

      const res = await fetch("/api/v1/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menyimpan profil");

      setShowSuccess(true);
    } catch (err) {
      setError("Profil gagal disimpan. Silakan coba lagi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="mx-auto w-full max-w-[760px] px-6 py-10 sm:px-8 md:py-[72px]">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-7 flex items-center gap-2 text-[17px] font-semibold text-black"
        >
          <ArrowLeft size={18} />
          Kembali
        </button>

        <header className="mb-4">
          <h1 className="text-[24px] font-bold leading-tight text-black">
            Edit Profile
          </h1>
          <p className="mt-2 text-[15px] font-medium text-[#5f5f5f]">
            Perbarui informasi profil Anda
          </p>
        </header>

        {error && (
          <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            <div className="flex gap-2">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>

            <button
              type="button"
              onClick={fetchProfile}
              className="flex shrink-0 items-center gap-1 font-semibold"
            >
              <RefreshCcw size={15} />
              Coba lagi
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-gray-200 bg-white px-[54px] py-[46px] shadow-[0_3px_4px_rgba(0,0,0,0.22)]">
          {loading ? (
            <div className="space-y-5">
              <div className="h-[72px] w-[72px] animate-pulse rounded-full bg-gray-200" />
              <div className="h-10 animate-pulse rounded-lg bg-gray-200" />
              <div className="h-10 animate-pulse rounded-lg bg-gray-200" />
              <div className="h-10 animate-pulse rounded-lg bg-gray-200" />
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <section className="mb-7 flex items-center gap-5">
                <div className="h-[72px] w-[72px] overflow-hidden rounded-full bg-[#b7ccff]">
                  <img
                    src="/profile-avatar.png"
                    alt="Foto Profil"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="text-[18px] font-bold text-black">
                    Foto Profil
                  </h2>
                  <p className="mt-1 text-[13px] font-medium text-[#666]">
                    JPG, PNG atau GIF. Maksimal 2MB
                  </p>

                  <button
                    type="button"
                    className="mt-3 rounded-xl bg-[#d9d9d9] px-8 py-2 text-[14px] font-semibold text-black hover:bg-[#cfcfcf]"
                  >
                    Upload Foto
                  </button>
                </div>
              </section>

              <div className="border-t border-[#bdbdbd] pt-6">
                <div className="space-y-4">
                  <Input
                    label="Nama Lengkap"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    icon="user"
                  />

                  <Input
                    label="Email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    icon="mail"
                  />
                </div>

                <div className="my-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-[#bdbdbd]" />
                  <p className="whitespace-nowrap text-[14px] font-medium text-[#666]">
                    Ubah Password (Opsional)
                  </p>
                  <div className="h-px flex-1 bg-[#bdbdbd]" />
                </div>

                <div className="space-y-4">
                  <Input
                    label="Password Baru"
                    name="newPassword"
                    value={form.newPassword}
                    onChange={handleChange}
                    icon="lock"
                    type="password"
                    helper="Kosongkan jika tidak ingin mengubah password"
                  />

                  <Input
                    label="Email"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    icon="lock"
                    type="password"
                  />
                </div>

                <div className="pt-5">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ED1C24] py-3 text-[14px] font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save size={16} />
                    {saving ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-[320px] rounded-2xl bg-white px-6 py-8 text-center shadow-lg">
            <h2 className="text-[16px] font-bold text-black">
              Perubahan berhasil
            </h2>
            <p className="mt-1 text-[12px] text-[#777]">
              Perubahan tersimpan
            </p>

            <div className="mx-auto my-6 flex h-[110px] w-[110px] items-center justify-center rounded-full bg-[#ED1C24]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowSuccess(false);
                window.history.back();
              }}
              className="w-full rounded-lg border border-[#ED1C24] py-2 text-[13px] font-semibold text-[#ED1C24] transition hover:bg-red-50"
            >
              Kembali
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  icon,
  type = "text",
  helper,
}) {
  const Icon =
    icon === "user" ? User : icon === "mail" ? Mail : icon === "lock" ? Lock : null;

  return (
    <div>
      <label className="mb-2 block text-[14px] font-medium text-[#666]">
        {label}
      </label>

      <div className="flex h-[38px] items-center rounded-lg border border-gray-200 bg-white px-4">
        {Icon && <Icon size={15} className="mr-3 text-black" />}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="h-full w-full bg-transparent text-[11px] font-medium text-black outline-none"
        />
      </div>

      {helper && (
        <p className="mt-2 text-[9px] font-medium text-[#666]">
          {helper}
        </p>
      )}
    </div>
  );
}