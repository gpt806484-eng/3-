"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Story, StoryQuestion } from "@/lib/content/stories";
import { FeedbackBox } from "@/components/games/shared";
import { awardBadge } from "@/lib/content/extras";

function QuestionBlock({
  q,
  onAnswered,
}: {
  q: StoryQuestion;
  onAnswered?: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="rounded-3xl bg-white p-5 shadow">
      <p className="text-lg font-extrabold">🤔 {q.prompt}</p>
      <div className="mt-3 grid gap-2">
        {q.options.map((opt, i) => {
          const answered = picked !== null;
          let style = "border-ivory-dark bg-ivory hover:border-brand";
          if (answered) {
            if (i === q.correctIndex) style = "border-brand bg-brand-light";
            else if (i === picked) style = "border-coral bg-coral-soft";
            else style = "border-ivory-dark bg-ivory opacity-60";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(i);
                onAnswered?.(i === q.correctIndex);
              }}
              className={`rounded-2xl border-2 p-3 text-right font-bold transition-colors ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <>
          <FeedbackBox correct={picked === q.correctIndex} text={q.explain} />
          {picked !== q.correctIndex && (
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="mt-3 rounded-full bg-brand px-5 py-2 text-sm font-extrabold text-white hover:bg-brand-dark"
            >
              🔄 أعد المحاولة
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default function StoryView({ story }: { story: Story }) {
  const [stage, setStage] = useState<"scenes" | "decision" | "ending" | "questions">("scenes");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [decided, setDecided] = useState(false);
  const [answeredCount, setAnsweredCount] = useState(0);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="مسار الصفحة" className="text-sm text-ink/60">
        <Link href="/stories" className="hover:underline">الحكايات</Link>
        <span aria-hidden> ← </span>
        <span>{story.title}</span>
      </nav>
      <h1 className="mt-3 text-3xl font-extrabold text-brand-dark">📖 {story.title}</h1>
      <p className="mt-1 text-sm font-bold text-coral">🎯 المهارة: {story.skill}</p>

      <Image
        src={story.image}
        alt={story.imageAlt}
        width={900}
        height={500}
        className="mt-5 w-full rounded-3xl border-4 border-white shadow-lg"
      />

      {/* المشاهد */}
      {stage === "scenes" && (
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-lg">
          <p className="text-sm font-bold text-ink/50">
            المشهد {sceneIndex + 1} من {story.scenes.length}
          </p>
          <p className="mt-2 text-xl leading-loose">{story.scenes[sceneIndex]}</p>
          <div className="mt-5 flex justify-between gap-3">
            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => setSceneIndex((i) => i - 1)}
              className="rounded-full border-2 border-brand px-5 py-2 font-extrabold text-brand-dark disabled:opacity-40 hover:bg-brand-light"
            >
              → السابق
            </button>
            <button
              type="button"
              onClick={() => {
                if (sceneIndex + 1 >= story.scenes.length) setStage("decision");
                else setSceneIndex((i) => i + 1);
              }}
              className="rounded-full bg-brand px-6 py-2 font-extrabold text-white hover:bg-brand-dark"
            >
              {sceneIndex + 1 >= story.scenes.length ? "لحظة القرار! ⚡" : "تابع ←"}
            </button>
          </div>
        </div>
      )}

      {/* لحظة القرار */}
      {stage === "decision" && (
        <div className="mt-6">
          <p className="mb-3 rounded-full bg-sun px-4 py-1.5 text-center font-extrabold w-fit mx-auto">
            ⚡ لحظة القرار — ساعد بطل الحكاية!
          </p>
          <QuestionBlock q={story.decision} onAnswered={(c) => c && setDecided(true)} />
          {decided && (
            <button
              type="button"
              onClick={() => setStage("ending")}
              className="mt-4 w-full rounded-full bg-sun px-6 py-3 text-lg font-extrabold text-ink hover:brightness-95"
            >
              شاهد ماذا حدث ←
            </button>
          )}
        </div>
      )}

      {/* النهاية */}
      {stage === "ending" && (
        <div className="mt-6 rounded-3xl bg-brand-light p-6 shadow-lg">
          <h2 className="text-xl font-extrabold text-brand-dark">🌈 نهاية الحكاية</h2>
          {story.ending.map((p, i) => (
            <p key={i} className="mt-3 text-lg leading-loose">{p}</p>
          ))}
          <button
            type="button"
            onClick={() => setStage("questions")}
            className="mt-5 w-full rounded-full bg-brand px-6 py-3 text-lg font-extrabold text-white hover:bg-brand-dark"
          >
            أسئلة الحكاية (3 أسئلة) ←
          </button>
        </div>
      )}

      {/* الأسئلة */}
      {stage === "questions" && (
        <div className="mt-6 grid gap-4">
          <h2 className="text-xl font-extrabold text-brand-dark">✍️ هل كنت منتبهًا؟</h2>
          {story.questions.map((q, i) => (
            <QuestionBlock
              key={i}
              q={q}
              onAnswered={(c) => {
                if (c) {
                  const n = answeredCount + 1;
                  setAnsweredCount(n);
                  if (n >= story.questions.length) awardBadge("story-lover");
                }
              }}
            />
          ))}
          {answeredCount >= story.questions.length && (
            <div className="rounded-3xl border-4 border-sun bg-sun-soft p-5 text-center">
              <p className="text-lg font-extrabold">
                🎉 رائع! أنهيت الحكاية وأسئلتها وحصلت على شارة «📖 صديق الحكايات»!
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                <Link href="/stories" className="rounded-full bg-brand px-6 py-2 font-extrabold text-white hover:bg-brand-dark">
                  حكاية أخرى
                </Link>
                <Link href="/challenges" className="rounded-full border-2 border-brand px-6 py-2 font-extrabold text-brand-dark hover:bg-brand-light">
                  🏅 شاراتي
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
