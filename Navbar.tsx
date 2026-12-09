"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAge, AGE_GROUPS } from "@/components/AgeContext";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/learn", label: "تعلّم" },
  { href: "/games", label: "الألعاب" },
  { href: "/stories", label: "الحكايات" },
  { href: "/videos", label: "شاهد وتعلّم" },
  { href: "/challenges", label: "تحدّي السلامة" },
  { href: "/parents", label: "للأهل" },
  { href: "/teachers", label: "للمعلمين" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { age, chosen } = useAge();
  const ageLabel = AGE_GROUPS.find((g) => g.id === age)?.label ?? "";

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b-4 border-sun shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span
            aria-hidden
            className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-2xl text-white shadow"
          >
            🚸
          </span>
          <span className="leading-tight">
            <span className="block font-extrabold text-brand-dark text-lg">
              شارع آمن، طفل آمن
            </span>
            <span className="block text-xs text-ink/60">نتعلّم، ننتبه، ونصل بأمان</span>
          </span>
        </Link>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-1.5 text-sm font-bold transition-colors ${
                pathname === l.href
                  ? "bg-brand text-white"
                  : "text-ink/80 hover:bg-brand-light hover:text-brand-dark"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/learn"
            className="mr-2 rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-ink shadow hover:brightness-95"
          >
            ابدأ التعلّم 🚀
          </Link>
        </nav>

        <button
          type="button"
          className="lg:hidden rounded-xl border-2 border-brand/30 bg-white px-3 py-2 text-xl"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="قائمة الهاتف"
          className="lg:hidden border-t border-ivory-dark bg-white px-4 pb-4 pt-2"
        >
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 font-bold ${
                    pathname === l.href
                      ? "bg-brand text-white"
                      : "text-ink/80 hover:bg-brand-light"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/learn"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-xl bg-sun px-4 py-2.5 text-center font-extrabold text-ink"
              >
                ابدأ التعلّم 🚀
              </Link>
            </li>
          </ul>
          {chosen && (
            <p className="mt-2 text-center text-xs text-ink/60">
              فئتك العمرية الحالية: {ageLabel}
            </p>
          )}
        </nav>
      )}
    </header>
  );
}
