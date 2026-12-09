"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAge, AGE_GROUPS, AgePicker } from "@/components/AgeContext";
import type { Lesson } from "@/lib/content/lessons";
import { FeedbackBox } from "@/components/games/shared";

export default function LessonView({
  lesson,
  nextSlug,
}: {
  lesson: Lesson;
  nextSlug: string | null;
}) {
  const { age } = useAge();
  const content = lesson.byAge[age];
  const [picked, setPicked] = useState<number | null>(null);
  const ageLabel = AGE_GROUPS.find((g) => g.id === age)?.label;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10">
      <nav aria-label="مسار الصفحة" className="text-sm text-ink/60">
        <Link href="/learn" className="hover:underline">تعلّم</Link>
        <span aria-hidden> ← </span>
        <span>{lesson.title}</span>
      </nav>

      <h1 className="mt-3 text-3xl font-extrabold text-brand-dark">{lesson.title}</h1>

      <div className="mt-3 rounded-2xl bg-brand-light p-4">
        <p className="font-extrabold text-brand-dark">🎯 الهدف التعليمي</p>
        <p className="mt-1 leading-relaxed">{lesson.goal}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-bold text-ink/60">المحتوى معروض لفئة: {ageLabel}</span>
        <AgePicker compact />
      </div>

      {/* المشهد البصري */}
      <Image
        src={lesson.image}
        alt={lesson.imageAlt}
        width={900}
        height={500}
        className="mt-6 w-full rounded-3xl border-4 border-white shadow-lg"
      />

      {/* الشرح المبسط */}
      <section className="mt-6" aria-label="الشرح">
        {content.explain.map((p, i) => (
          <p
            key={`${age}-${i}`}
            className="mt-3 rounded-2xl bg-white p-4 text-lg leading-relaxed shadow-sm"
          >
            {p}
          </p>
        ))}
      </section>

      {/* مثال من الحياة */}
      <div className="mt-5 rounded-2xl border-r-8 border-coral bg-coral-soft p-4">
        <p className="font-extrabold">🏘️ مثال من حياتنا</p>
        <p className="mt-1 leading-relaxed">{lesson.example}</p>
      </div>

      {/* السؤال التفاعلي */}
      <section className="mt-6 rounded-3xl bg-white p-6 shadow-lg" aria-label="سؤال تفاعلي">
        <p className="text-xl font-extrabold">🤔 {content.question.prompt}</p>
        <div className="mt-4 grid gap-3">
          {content.question.options.map((opt, i) => {
            const answered = picked !== null;
            let style = "border-ivory-dark bg-ivory hover:border-brand";
            if (answered) {
              if (i === content.question.correctIndex) style = "border-brand bg-brand-light";
              else if (i === picked) style = "border-coral bg-coral-soft";
              else style = "border-ivory-dark bg-ivory opacity-60";
            }
            return (
              <button
                key={`${age}-${i}`}
                type="button"
                disabled={picked !== null}
                onClick={() => setPicked(i)}
                className={`rounded-2xl border-2 p-4 text-right text-lg font-bold transition-colors ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <>
            <FeedbackBox
              correct={picked === content.question.correctIndex}
              text={content.question.explain}
            />
            {picked !== content.question.correctIndex && (
              <button
                type="button"
                onClick={() => setPicked(null)}
                className="mt-3 rounded-full bg-brand px-6 py-2 font-extrabold text-white hover:bg-brand-dark"
              >
                🔄 أعد المحاولة
              </button>
            )}
          </>
        )}
      </section>

      {/* النشاط */}
      <div className="mt-5 rounded-2xl border-r-8 border-sun bg-sun-soft p-4">
        <p className="font-extrabold">✂️ {lesson.activity}</p>
      </div>

      {/* الملخص */}
      <section className="mt-6 rounded-3xl bg-brand p-6 text-white" aria-label="ملخص الدرس">
        <h2 className="text-xl font-extrabold">📌 نتذكر ثلاث نقاط</h2>
        <ul className="mt-3 grid gap-2">
          {lesson.summary.map((s, i) => (
            <li key={i} className="flex gap-2 leading-relaxed">
              <span aria-hidden>⭐</span>
              {s}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <Link
          href="/learn"
          className="rounded-full border-2 border-brand px-6 py-2.5 font-extrabold text-brand-dark hover:bg-brand-light"
        >
          → كل الدروس
        </Link>
        {nextSlug ? (
          <Link
            href={`/learn/${nextSlug}`}
            className="rounded-full bg-brand px-6 py-2.5 font-extrabold text-white hover:bg-brand-dark"
          >
            الدرس التالي ←
          </Link>
        ) : (
          <Link
            href="/quiz"
            className="rounded-full bg-sun px-6 py-2.5 font-extrabold text-ink hover:brightness-95"
          >
            أنهيت الوحدة! جرّب الاختبار 🏁
          </Link>
        )}
      </div>
    </article>
  );
}
