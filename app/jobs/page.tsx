"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const jobs = [
  {
    title: "Digital Marketing Intern",
    company: "GrowthLab Indonesia",
    location: "Jakarta",
    type: "Internship",
    category: "Marketing",
    salary: "Rp1.500.000 - Rp2.500.000",
    description:
      "Membantu mengelola media sosial, membuat strategi pemasaran, dan menganalisis performa konten.",
  },
  {
    title: "Social Media Specialist",
    company: "Creative Studio",
    location: "Bogor",
    type: "Full-time",
    category: "Social Media",
    salary: "Rp4.000.000 - Rp6.000.000",
    description:
      "Mengembangkan konten media sosial, mengelola akun, dan meningkatkan engagement.",
  },
  {
    title: "Business Development Intern",
    company: "FutureWorks",
    location: "Depok",
    type: "Internship",
    category: "Business",
    salary: "Rp1.000.000 - Rp2.000.000",
    description:
      "Membantu riset pasar, mengidentifikasi peluang bisnis, dan mengembangkan strategi pertumbuhan.",
  },
  {
    title: "Graphic Designer",
    company: "Pixel Creative",
    location: "Bandung",
    type: "Full-time",
    category: "Design",
    salary: "Rp4.000.000 - Rp5.500.000",
    description:
      "Membuat desain visual untuk kebutuhan branding, media sosial, dan promosi.",
  },
];

function JobsContent() {
  const params = useParams();
  const router = useRouter();
  const id = String(params?.id ?? "");

  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location} ${job.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="font-semibold text-blue-700"
        >
          ← Kembali ke Beranda
        </button>

        <h1 className="mt-6 text-4xl font-extrabold text-slate-900">
          Cari Pekerjaan
        </h1>

        {id && (
          <p className="mt-2 text-sm text-slate-500">
            ID yang dipilih: {id}
          </p>
        )}

        <p className="mt-3 text-slate-600">
          Temukan pekerjaan yang sesuai dengan kemampuan dan minatmu.
        </p>

        <input
          type="text"
          placeholder="Cari posisi, perusahaan, lokasi, atau kategori..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mt-8 w-full rounded-xl border bg-white px-5 py-4 outline-none focus:border-blue-600"
        />

        <div className="mt-8 space-y-5">
          {filteredJobs.map((job, index) => (
            <div
              key={index}
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {job.title}
              </h2>

              <p className="mt-2 text-slate-600">
                {job.company} • {job.location}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
                  {job.type}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                  {job.category}
                </span>
              </div>

              <p className="mt-4 font-semibold text-green-700">
                {job.salary}
              </p>

              <p className="mt-3 leading-7 text-slate-600">
                {job.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`/jobs/${index}`}
                  className="rounded-lg border border-blue-700 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Lihat Detail
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedJob(job);
                    setSubmitted(false);
                  }}
                  className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Lamar Sekarang
                </button>
              </div>
            </div>
          ))}
          {filteredJobs.length === 0 && (
            <p className="py-10 text-center text-slate-500">
              Lowongan tidak ditemukan.
            </p>
          )}
        </div>
      </div>

      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">
            {submitted ? (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-green-700">
                  Lamaran Berhasil!
                </h2>
                <p className="mt-4 text-slate-600">
                  Lamaran untuk posisi {selectedJob.title} berhasil disiapkan.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="mt-6 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-slate-900">
                  Form Lamaran
                </h2>

                <p className="mt-2 font-medium text-blue-700">
                  {selectedJob.title}
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="mb-2 block font-medium">
                      Nama Lengkap
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Masukkan nama lengkap"
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-medium">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="Masukkan email"
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-medium">
                      Nomor Telepon
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="Masukkan nomor telepon"
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-medium">
                      Ceritakan alasan kamu melamar
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan alasan kamu tertarik pada posisi ini..."
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(null)}
                      className="w-full rounded-lg border px-4 py-3 font-semibold text-slate-700"
                    >
                      Batal
                    </button>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
                    >
                      Kirim Lamaran
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-600">Memuat...</div>}>
      <JobsContent />
    </Suspense>
  );
}