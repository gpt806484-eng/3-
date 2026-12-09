/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";
import {
  emergencyNumbers,
  learnModules,
  topicsList,
  videos,
  type TopicId,
  type VideoItem,
} from "@/lib/content/videos";

function thumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function PlayerModal({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-ink/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`مشاهدة: ${video.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-brand-dark">{video.title}</h3>
            <p className="text-xs text-ink/60">
              {video.channel} · {video.duration} · {video.ages}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المشغّل"
            className="shrink-0 rounded-full bg-ivory px-3 py-1.5 font-bold hover:bg-coral-soft"
          >
            ✕
          </button>
        </div>

        <div className="mt-3 aspect-video w-full overflow-hidden rounded-2xl bg-ink">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink/75">{video.desc}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-ink/60">
            🎯 ستتعلم: {video.skill}
          </p>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-brand px-4 py-1.5 text-sm font-extrabold text-brand-dark hover:bg-brand-light"
          >
            افتح في يوتيوب ↗
          </a>
        </div>
        <p className="mt-2 text-xs text-ink/50">
          إن لم يظهر الفيديو هنا (بسبب إعدادات الشبكة أو المدرسة)، اضغط «افتح في يوتيوب».
        </p>
      </div>
    </div>
  );
}

function EmergencyTrainer() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const steps = [
    { key: "s1", q: "رأيتَ حادثًا أمام المدرسة. أول ما تفعله؟", correct: "أقف على الرصيف بعيدًا عن السيارات", wrong: ["أركض لأرفع المصاب", "أقف وسط الشارع لأشير للسيارات"] },
    { key: "s2", q: "من ينادي للمساعدة؟", correct: "أنادي بأعلى صوتي شخصًا بالغًا قريبًا", wrong: ["أتصرف وحدي بلا إخبار أحد", "أنتظر حتى يمر أحد صدفة"] },
    { key: "s3", q: "رقم الإسعاف في فلسطين هو:", correct: "101", wrong: ["911", "112"] },
    { key: "s4", q: "أثناء مكالمة الطوارئ أقول:", correct: "ماذا حدث؟ وأين؟ وكم عدد المصابين؟", wrong: ["أصرخ فقط ثم أغلق الخط", "أنتظر أن يسألوني كل شيء بالتفصيل"] },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg border-t-8 border-coral">
      <h3 className="text-xl font-extrabold text-brand-dark">🚑 تدريب: تصرّف صحيحًا عند الحادث</h3>
      <p className="mt-1 text-sm text-ink/70">اختر الإجابة الصحيحة في كل خطوة — تعلّم بأمان قبل أن تحتاجها.</p>
      <div className="mt-4 grid gap-4">
        {steps.map((s, si) => {
          const opts = [s.correct, ...s.wrong];
          const picked = answers[s.key];
          return (
            <div key={s.key} className="rounded-2xl bg-ivory p-4">
              <p className="font-extrabold">{si + 1}. {s.q}</p>
              <div className="mt-2 grid gap-2">
                {opts.map((o) => {
                  const isPicked = picked === o;
                  const showState = submitted || (picked !== undefined && isPicked);
                  const good = o === s.correct;
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((a) => ({ ...a, [s.key]: o }))}
                      className={`rounded-xl border-2 p-2.5 text-right text-sm font-bold ${
                        showState && good
                          ? "border-brand bg-brand-light"
                          : showState && isPicked && !good
                          ? "border-coral bg-coral-soft"
                          : "border-ivory-dark bg-white hover:border-brand"
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {picked !== undefined && !submitted && (
                <p className={`mt-2 text-sm font-bold ${picked === s.correct ? "text-brand-dark" : "text-coral"}`} role="status">
                  {picked === s.correct ? "✅ صحيح! " : "❌ حاول مرة أخرى. "}
                  {picked === s.correct
                    ? "أنت تعرف ما تفعله في الطوارئ."
                    : "تذكّر: أمانك أولًا، ثم نادِ الكبار."}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {!submitted ? (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="mt-4 w-full rounded-full bg-brand px-6 py-3 font-extrabold text-white hover:bg-brand-dark"
        >
          أرِني النتيجة 🏁
        </button>
      ) : (
        <div className="mt-4 rounded-2xl border-2 border-brand bg-brand-light p-4" role="status">
          <p className="font-extrabold text-brand-dark">
            ✓ أكملت التدريب — تذكّر دائمًا: لا تنقل المصاب، ولا تقف وسط الشارع، ونادِ الكبار فورًا.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {emergencyNumbers.map((n) => (
              <div key={n.number} className="rounded-xl bg-white p-3 text-center shadow-sm">
                <p className="text-2xl" aria-hidden>{n.icon}</p>
                <p className="text-2xl font-extrabold text-brand-dark font-mono">{n.number}</p>
                <p className="text-xs font-bold text-ink/70">{n.label}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { setSubmitted(false); setAnswers({}); }}
            className="mt-3 rounded-full bg-sun px-5 py-2 text-sm font-extrabold text-ink hover:brightness-95"
          >
            🔄 أعد التدريب
          </button>
        </div>
      )}
    </div>
  );
}

function FocusTrainer() {
  const [distractions, setDistractions] = useState<string[]>([]);
  const items = [
    { id: "phone", label: "أنا أنظر إلى شاشة الهاتف وأنا أمشي في الرصيف", bad: true },
    { id: "headphones", label: "أنا أضع سماعتين بأعلى صوت أثناء العبور", bad: true },
    { id: "game", label: "أنا ألعب لعبة على الجوال وأنا أقترب من الشارع", bad: true },
    { id: "chat", label: "أنا أتحدث مع صديقي وأنا أمشي على الرصيف", bad: false },
    { id: "look", label: "أنا أنزع السماعة وأتوقف قبل عبور الشارع", bad: false },
    { id: "run", label: "أنا أركض إلى الشارع لألحق سيارة أبيض", bad: true },
  ];
  const badItems = items.filter((i) => i.bad);
  const foundBad = distractions.filter((id) => items.find((i) => i.id === id)?.bad).length;
  const done = foundBad === badItems.length;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg border-t-8 border-brand">
      <h3 className="text-xl font-extrabold text-brand-dark">📵 اكتشف ما يشتّت انتباهك</h3>
      <p className="mt-1 text-sm text-ink/70">
        اضغط على كل تصرف يشوّد انتباه الطفل عن الطريق ({badItems.length} تصرفات).
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {items.map((i) => {
          const picked = distractions.includes(i.id);
          return (
            <button
              key={i.id}
              type="button"
              disabled={picked}
              onClick={() => setDistractions((d) => [...d, i.id])}
              className={`rounded-2xl border-2 p-3 text-right text-sm font-bold ${
                picked
                  ? i.bad
                    ? "border-coral bg-coral-soft"
                    : "border-brand bg-brand-light"
                  : "border-ivory-dark bg-ivory hover:border-brand"
              }`}
            >
              {i.label} {picked && (i.bad ? "⚠️" : "✓")}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-4 rounded-2xl border-2 border-sun bg-sun-soft p-4" role="status">
          <p className="font-extrabold">
            🎉 أحسنت! القاعدة الذهبية: قبل أي عبور — الهاتف في الجيب، السماعة خارج الأذن، والعينان على الطريق.
          </p>
          <button
            type="button"
            onClick={() => setDistractions([])}
            className="mt-3 rounded-full bg-brand px-5 py-2 text-sm font-extrabold text-white hover:bg-brand-dark"
          >
            🔄 أعد المحاولة
          </button>
        </div>
      )}
    </div>
  );
}

export default function VideoGallery() {
  const [filter, setFilter] = useState<TopicId | "all">("all");
  const [active, setActive] = useState<VideoItem | null>(null);
  const [openModule, setOpenModule] = useState<string | null>(null);

  const shown = useMemo(
    () => (filter === "all" ? videos : videos.filter((v) => v.topic === filter)),
    [filter]
  );

  return (
    <>
      {/* تصفية الموضوعات */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية الفيديوهات حسب الموضوع">
        <button
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          className={`rounded-full border-2 px-4 py-2 text-sm font-extrabold transition-colors ${
            filter === "all" ? "border-brand bg-brand text-white" : "border-brand/30 bg-white text-brand-dark hover:border-brand"
          }`}
        >
          🎬 الكل ({videos.length})
        </button>
        {topicsList.map((t) => {
          const count = videos.filter((v) => v.topic === t.id).length + learnModules.filter((m) => m.topic === t.id).length;
          if (count === 0) return null;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              aria-pressed={filter === t.id}
              className={`rounded-full border-2 px-4 py-2 text-sm font-extrabold transition-colors ${
                filter === t.id ? "border-brand bg-brand text-white" : "border-brand/30 bg-white text-brand-dark hover:border-brand"
              }`}
            >
              {t.icon} {t.label} ({count})
            </button>
          );
        })}
      </div>

      {/* الفيديوهات */}
      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((v) => (
          <article key={v.id} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg">
            <button
              type="button"
              onClick={() => setActive(v)}
              className="relative block aspect-video w-full overflow-hidden bg-ink text-right"
              aria-label={`شاهد: ${v.title}`}
            >
              <img
                src={thumb(v.youtubeId)}
                alt={`صورة مصغرة من الفيديو: ${v.title}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-ink/20">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/95 text-2xl text-white shadow-xl transition-transform duration-200 hover:scale-110" aria-hidden>
                  ▶
                </span>
              </span>
              <span className="absolute bottom-2 left-2 rounded-md bg-ink/85 px-2 py-0.5 text-xs font-bold text-white font-mono">
                {v.duration}
              </span>
            </button>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-extrabold leading-snug text-brand-dark">{v.title}</h3>
              <p className="mt-1 text-xs font-bold text-ink/55">
                📺 {v.channel} · 👧 {v.ages} · ⏱️ {v.duration}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{v.desc}</p>
              <p className="mt-2 rounded-xl bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-dark">
                🎯 {v.skill}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActive(v)}
                  className="rounded-full bg-brand px-4 py-2 text-sm font-extrabold text-white hover:bg-brand-dark"
                >
                  شاهد في الموقع ▶
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-brand px-4 py-2 text-sm font-extrabold text-brand-dark hover:bg-brand-light"
                >
                  المصدر ↗
                </a>
              </div>
            </div>
          </article>
        ))}

        {/* الوحدات التفاعلية الداخلية */}
        {filter === "all" || learnModules.some((m) => m.topic === filter)
          ? learnModules
              .filter((m) => filter === "all" || m.topic === filter)
              .map((m) => (
                <article key={m.id} className="flex flex-col rounded-3xl bg-brand p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">نشاط تفاعلي داخل الموقع</span>
                    <span className="text-xs font-bold text-white/70">👧 {m.ages}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold leading-snug">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/85">{m.intro}</p>
                  <p className="mt-2 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold">🎯 {m.skill}</p>
                  <button
                    type="button"
                    onClick={() => setOpenModule(m.id)}
                    className="mt-3 rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-ink hover:brightness-95"
                  >
                    ابدأ النشاط ▶
                  </button>
                </article>
              ))
          : null}
      </div>

      {/* نافذة النشاط التفاعلي */}
      {openModule && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenModule(null)}
        >
          <div className="mx-auto my-6 max-w-2xl" onClick={(e) => e.stopPropagation()}>
            {openModule === "m-emergency" ? <EmergencyTrainer /> : <FocusTrainer />}
            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={() => setOpenModule(null)}
                className="rounded-full bg-white px-6 py-2 font-extrabold text-brand-dark hover:bg-ivory"
              >
                إغلاق ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {active && <PlayerModal video={active} onClose={() => setActive(null)} />}
    </>
  );
}
