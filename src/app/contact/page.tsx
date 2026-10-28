
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";

import Navbar from "@/components/Navbar";

// ========================================
// COMPANY CONTACT INFORMATION
// ========================================

const company = {
  name: "CV. Gudang Kreasi Mandiri",
  email: "Kreasimandiri.business@gmail.com",
  phone: "082363557155",
  whatsapp: "6282363557155",
  address:
    "Jl. Puri Babakan Sakinah No. 18, RT 04/RW 09, Bogor Utara, Bogor, Jawa Barat",
};

const serviceOptions = [
  "Event & Event Management",
  "KOL & Influencer",
  "Talent & Model",
  "Event Crew",
  "Creative Agency",
  "Wedding Organizer",
  "Belum Menentukan",
];

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  timeline: "",
  message: "",
};

const whatsappUrl = `https://wa.me/${company.whatsapp}`;

const gmailUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=" +
  encodeURIComponent(company.email);

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(company.address);

// ========================================
// CONTACT PAGE
// ========================================

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const projectBrief = [
      "Halo Gudang Kreasi Mandiri,",
      "",
      "Saya ingin mengajukan konsultasi proyek dengan informasi berikut:",
      "",
      `Nama: ${form.name}`,
      `Perusahaan / Organisasi: ${form.company || "-"}`,
      `Email: ${form.email}`,
      `WhatsApp / Telepon: ${form.phone}`,
      `Layanan yang Dibutuhkan: ${form.service}`,
      `Estimasi Waktu Proyek: ${form.timeline || "-"}`,
      "",
      "Deskripsi Proyek:",
      form.message,
      "",
      "Mohon informasi lebih lanjut. Terima kasih.",
    ].join("\n");

    const url =
      `${whatsappUrl}?text=${encodeURIComponent(projectBrief)}`;

    // Membuka WhatsApp dengan project brief yang sudah terisi.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "h-12 w-full rounded-none border border-white/30 bg-white/[0.06] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/50 focus:border-[#dfceb1] focus:bg-white/[0.1]";

  return (
    <main className="overflow-x-clip bg-[#f8f5ef]">
      <Navbar />

      {/* ==========================================
          SLIDE 01 - PROJECT INQUIRY
      ========================================== */}

      <section
        id="project-inquiry"
        className="flex min-h-[100svh] items-center bg-[#31563d] px-0 pb-12 pt-28 text-white lg:pb-12 lg:pt-28"
      >
        <div className="container-custom w-full">
          <div className="mx-auto w-full max-w-[1160px]">

            {/* INTRODUCTION */}
            <div className="mb-8 md:mb-10">
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#dfceb1]">
                LET&apos;S CREATE WHAT&apos;S NEXT
              </p>

              <h1 className="max-w-5xl text-[clamp(48px,6.5vw,100px)] font-semibold uppercase leading-[0.94] tracking-[-0.075em]">
                YOUR IDEA
                <br />
                CAN GO FURTHER
                <span className="text-[#dfceb1]">.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-[1.85] text-white/75 md:text-base">
                Punya rencana event, kampanye, atau proyek
                kreatif? Ceritakan kebutuhan Anda kepada
                kami. Bersama Gudang Kreasi Mandiri,
                mari wujudkan ide menjadi pengalaman
                yang berkesan.
              </p>
            </div>

            {/* PROJECT FORM */}
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[1000px]"
            >
              <div className="grid gap-3 md:grid-cols-2">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="sr-only"
                  >
                    Nama lengkap
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Nama Lengkap *"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                {/* COMPANY */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="sr-only"
                  >
                    Perusahaan atau organisasi
                  </label>

                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Perusahaan / Organisasi"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(event) =>
                      updateField("company", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="sr-only"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Email *"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="sr-only"
                  >
                    WhatsApp atau telepon
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="WhatsApp / Telepon *"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                {/* SERVICE */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="sr-only"
                  >
                    Layanan yang dibutuhkan
                  </label>

                  <select
                    id="contact-service"
                    required
                    value={form.service}
                    onChange={(event) =>
                      updateField("service", event.target.value)
                    }
                    className={`${inputClass} cursor-pointer ${
                      !form.service ? "text-white/50" : ""
                    }`}
                  >
                    <option value="" disabled>
                      Pilih Layanan yang Dibutuhkan *
                    </option>

                    {serviceOptions.map((service) => (
                      <option
                        key={service}
                        value={service}
                        className="bg-[#203e2d] text-white"
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* TIMELINE */}
                <div>
                  <label
                    htmlFor="contact-timeline"
                    className="sr-only"
                  >
                    Estimasi waktu proyek
                  </label>

                  <input
                    id="contact-timeline"
                    type="text"
                    placeholder="Estimasi Waktu Proyek"
                    value={form.timeline}
                    onChange={(event) =>
                      updateField("timeline", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                {/* MESSAGE */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="sr-only"
                  >
                    Ceritakan proyek Anda
                  </label>

                  <textarea
                    id="contact-message"
                    placeholder="Ceritakan tentang proyek Anda... *"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    className="min-h-[110px] w-full resize-y rounded-none border border-white/30 bg-white/[0.06] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-white/50 focus:border-[#dfceb1] focus:bg-white/[0.1]"
                  />
                </div>
              </div>

              {/* SUBMIT */}
              <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#dfceb1] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#203e2d] transition-colors hover:bg-white"
                >
                  Send Project Brief
                  <Send size={16} />
                </button>

                <p className="max-w-sm text-xs leading-[1.7] text-white/55">
                  Formulir akan membuka WhatsApp dengan
                  informasi proyek yang sudah Anda isi.
                </p>
              </div>
            </form>

            {/* SCROLL INDICATOR */}
            <div className="mt-8 flex justify-end">
              <a
                href="#contact-information"
                className="inline-flex items-center gap-3 border-b border-white/40 pb-2 text-xs font-semibold text-white/75 transition-colors hover:text-white"
              >
                View Contact Information
                <ArrowDown size={17} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
          SLIDE 02 - CONTACT INFORMATION
      ========================================== */}

      <section
        id="contact-information"
        className="flex min-h-[100svh] scroll-mt-20 items-center bg-[#f8f5ef] py-24 text-[#203e2d]"
      >
        <div className="container-custom w-full">
          <div className="mx-auto w-full max-w-[1160px]">

            {/* HEADING */}
            <div className="mb-12 flex flex-col gap-5 border-b border-[#31563d]/20 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#819080]">
                  GET IN TOUCH
                </p>

                <h2 className="text-[clamp(60px,9vw,140px)] font-semibold uppercase leading-[0.9] tracking-[-0.075em]">
                  CONTACT
                  <span className="text-[#b5baa7]">.</span>
                </h2>
              </div>

              <p className="max-w-xs text-sm leading-[1.85] text-[#667064]">
                Hubungi tim kami melalui email,
                WhatsApp, atau kunjungi lokasi
                perusahaan.
              </p>
            </div>

            {/* CONTACT ROWS */}
            <div className="border-t border-[#31563d]/15">

              {/* EMAIL */}
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 border-b border-[#31563d]/15 py-7 transition-colors hover:bg-[#31563d]/[0.035] md:grid-cols-[180px_1fr_28px] md:items-center md:gap-8 md:py-9"
              >
                <div className="flex items-center gap-3">
                  <Mail size={18} strokeWidth={1.5} />

                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#819080]">
                    EMAIL
                  </span>
                </div>

                <span className="break-all text-lg font-semibold tracking-[-0.035em] md:text-2xl">
                  {company.email}
                </span>

                <ArrowUpRight
                  size={22}
                  className="hidden transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                />
              </a>

              {/* WHATSAPP */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 border-b border-[#31563d]/15 py-7 transition-colors hover:bg-[#31563d]/[0.035] md:grid-cols-[180px_1fr_28px] md:items-center md:gap-8 md:py-9"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle
                    size={18}
                    strokeWidth={1.5}
                  />

                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#819080]">
                    WHATSAPP
                  </span>
                </div>

                <span className="text-xl font-semibold tracking-[-0.035em] md:text-3xl">
                  {company.phone}
                </span>

                <ArrowUpRight
                  size={22}
                  className="hidden transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                />
              </a>

              {/* LOCATION */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 border-b border-[#31563d]/15 py-7 transition-colors hover:bg-[#31563d]/[0.035] md:grid-cols-[180px_1fr_28px] md:items-center md:gap-8 md:py-9"
              >
                <div className="flex items-center gap-3">
                  <MapPin size={18} strokeWidth={1.5} />

                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#819080]">
                    LOCATION
                  </span>
                </div>

                <div>
                  <p className="text-xl font-semibold tracking-[-0.035em] md:text-3xl">
                    Bogor, Jawa Barat
                  </p>

                  <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#667064]">
                    {company.address}
                  </p>
                </div>

                <ArrowUpRight
                  size={22}
                  className="hidden transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                />
              </a>

            </div>

            {/* BOTTOM */}
            <div className="mt-12 flex flex-col gap-5 text-xs text-[#819080] md:mt-16 md:flex-row md:items-center md:justify-between">
              <p>
                © {new Date().getFullYear()} {company.name}.
                All rights reserved.
              </p>

              <div className="flex items-center gap-6">
                <Link
                  href="/"
                  className="transition-colors hover:text-[#203e2d]"
                >
                  Back to Home
                </Link>

                <a
                  href="#project-inquiry"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#203e2d]"
                >
                  Send an Inquiry
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
