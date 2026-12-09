import Image from "next/image";
import Link from "next/link";
import { AgePicker } from "@/components/AgeContext";

const sections = [
  {
    href: "/learn",
    icon: "📚",
    title: "تعلّم قواعد المرور",
    desc: "دروس قصيرة وممتعة عن الرصيف والإشارات والعبور الآمن.",
    color: "border-brand",
  },
  {
    href: "/stories",
    icon: "📖",
    title: "شاهد الحكايات",
    desc: "حكايات ليان وأحمد وكريم من حاراتنا وشوارعنا.",
    color: "border-coral",
  },
  {
    href: "/games",
    icon: "🎮",
    title: "العب وتحدّ نفسك",
    desc: "ست ألعاب تفاعلية: طابق، رتّب، اكتشف الخطأ، واعبر بأمان!",
    color: "border-sun",
  },
  {
    href: "/videos",
    icon: "🎬",
    title: "شاهد وتعلّم (الفيديوهات)",
    desc: "فيديوهات توعوية حقيقية بالعربية: تشغّل داخل الموقع أو في مصدرها.",
    color: "border-brand",
  },
  {
    href: "/parents",
    icon: "👨‍👩‍👧",
    title: "تعلّم مع أهلك",
    desc: "نصائح وأنشطة عائلية وقائمة تحقق لطريق المدرسة.",
    color: "border-coral",
  },
  {
    href: "/teachers",
    icon: "🏫",
    title: "أنشطة المعلمين والصفوف",
    desc: "صفوف وأنشطة صفية ومتابعة تقدّم الطلاب بأسماء مستعارة.",
    color: "border-sun",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ===== القسم الرئيسي ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#dceef7] to-ivory">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14 grid items-center gap-8 md:grid-cols-2">
          <div className="text-center md:text-right">
            <p className="inline-block rounded-full bg-sun px-4 py-1.5 text-sm font-extrabold text-ink shadow">
              🇵🇸 من أجل أطفال فلسطين
            </p>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight text-brand-dark">
              شارع آمن، <span className="text-coral">طفل آمن</span>
            </h1>
            <p className="mt-3 text-xl font-bold text-ink/80">نتعلّم، ننتبه، ونصل بأمان</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              تعلّم كيف تعبر الطريق، وتفهم إشارات المرور، وتحمي نفسك وأصدقاءك في
              كل مشوار!
            </p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
              <Link
                href="/learn"
                className="rounded-full bg-brand px-8 py-3.5 text-lg font-extrabold text-white shadow-lg hover:bg-brand-dark"
              >
                هيا نتعلّم 🚀
              </Link>
              <Link
                href="/games"
                className="rounded-full border-3 border-2 border-brand bg-white px-8 py-3.5 text-lg font-extrabold text-brand-dark shadow hover:bg-brand-light"
              >
                لنلعب ونتحدّى أنفسنا 🎮
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/hero.svg"
              alt="شارع فلسطيني فيه ممر مشاة وإشارة مرور وطفلان يحملان حقيبتين مدرسيتين"
              width={640}
              height={480}
              priority
              className="gentle-bounce rounded-3xl border-4 border-white shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ===== شريط الطريق الزخرفي ===== */}
      <div className="h-3 w-full road-stripes bg-ink/85" aria-hidden />

      {/* ===== اختيار العمر ===== */}
      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="age-title">
        <h2 id="age-title" className="text-center text-3xl font-extrabold text-brand-dark">
          كم عمرك يا صديقي؟ 🎂
        </h2>
        <p className="mt-2 text-center text-ink/70">
          اختر عمرك لتناسبك الدروس والألعاب والأسئلة في كل الموقع.
        </p>
        <div className="mt-6">
          <AgePicker />
        </div>
      </section>

      {/* ===== أقسام التعلّم ===== */}
      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="sections-title">
        <h2 id="sections-title" className="text-center text-3xl font-extrabold text-brand-dark">
          ماذا نكتشف اليوم؟ ✨
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`card-pop rounded-3xl border-t-8 ${s.color} bg-white p-6 shadow`}
            >
              <span className="text-4xl" aria-hidden>
                {s.icon}
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-brand-dark">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{s.desc}</p>
              <span className="mt-3 inline-block font-extrabold text-brand">
                ← ادخل القسم
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== وحدة العبور ===== */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl bg-brand p-8 text-white md:flex items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">
              🦓 وحدة «عبور الطريق بأمان» — ابدأ من هنا!
            </h2>
            <p className="mt-2 text-white/85 leading-relaxed">
              أربعة دروس قصيرة تأخذك خطوة بخطوة: قبل أن تعبر، انظر وانتبه، ممر
              المشاة، ثم تطبيق عملي حقيقي.
            </p>
          </div>
          <Link
            href="/learn"
            className="mt-4 md:mt-0 inline-block shrink-0 rounded-full bg-sun px-8 py-3.5 text-lg font-extrabold text-ink shadow hover:brightness-95"
          >
            ابدأ الوحدة ←
          </Link>
        </div>
      </section>

      {/* ===== شاهد وتعلّم ===== */}
      <section className="mx-auto max-w-6xl px-4 py-10" aria-labelledby="video-title">
        <div className="grid items-center gap-6 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="video-title" className="text-2xl font-extrabold text-brand-dark">
              🎬 شاهد وتعلّم — فيديوهات توعوية حقيقية
            </h2>
            <p className="mt-2 leading-relaxed text-ink/75">
              ١١ مقطعًا عربيًا موثوقًا عن العبور الآمن والإشارات والحافلة وحزام
              الأمان والدراجة، مع نشاطين تفاعليين: «انتباهك للطريق لا للشاشة»،
              و«كيف أتصرف عند رؤية حادث» مع أرقام الطوارئ في فلسطين.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
              <span className="rounded-full bg-brand-light px-3 py-1.5 text-brand-dark">⏱️ مدة ومصدر لكل مقطع</span>
              <span className="rounded-full bg-sun-soft px-3 py-1.5">🔒 تشغيل آمن داخل الموقع</span>
              <span className="rounded-full bg-coral-soft px-3 py-1.5">🧩 أنشطة بديلة لا أزرار وهمية</span>
            </div>
            <Link
              href="/videos"
              className="mt-5 inline-block rounded-full bg-brand px-7 py-3 font-extrabold text-white shadow hover:bg-brand-dark"
            >
              ادخل قسم شاهد وتعلّم ←
            </Link>
          </div>
          <Image
            src="/images/street-real.svg"
            alt="شارع فلسطيني فيه ممر مشاة وإشارة ضوئية ومبانٍ حجرية"
            width={520}
            height={340}
            className="w-full rounded-2xl border-4 border-ivory-dark object-cover shadow"
          />
        </div>
      </section>

      {/* ===== القاعدة الذهبية ===== */}
      <section className="mx-auto max-w-4xl px-4 pb-6 text-center">
        <div className="rounded-3xl border-4 border-dashed border-sun bg-sun-soft p-6">
          <p className="text-xl font-extrabold text-ink">
            ⭐ القاعدة الذهبية: حتى لو كانت الإشارة خضراء وممر المشاة أمامك —
            توقّف، وتأكد بعينيك أن العبور آمن، واطلب مساعدة شخص بالغ موثوق كلما
            احتجت.
          </p>
        </div>
      </section>
    </div>
  );
}
