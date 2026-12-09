import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-brand bg-brand-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">🚸 شارع آمن، طفل آمن</p>
          <p className="mt-2 text-sm text-white/80 leading-relaxed">
            موقع تعليمي تفاعلي لتعليم الأطفال في فلسطين قواعد السلامة المرورية:
            نتعلّم، ننتبه، ونصل بأمان.
          </p>
        </div>
        <nav aria-label="روابط سريعة">
          <p className="font-bold mb-2">أقسام الموقع</p>
          <ul className="grid grid-cols-2 gap-1 text-sm">
            <li><Link className="hover:underline" href="/learn">تعلّم</Link></li>
            <li><Link className="hover:underline" href="/games">الألعاب</Link></li>
            <li><Link className="hover:underline" href="/stories">الحكايات</Link></li>
            <li><Link className="hover:underline" href="/videos">شاهد وتعلّم</Link></li>
            <li><Link className="hover:underline" href="/challenges">تحدّي السلامة</Link></li>
            <li><Link className="hover:underline" href="/quiz">الاختبار</Link></li>
            <li><Link className="hover:underline" href="/parents">للأهل</Link></li>
            <li><Link className="hover:underline" href="/teachers">للمعلمين</Link></li>
            <li className="col-span-2 mt-1">
              <Link className="inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-xs font-extrabold text-ink hover:brightness-95" href="/deploy">
                🚀 النشر النهائي والحصول على رابط دائم
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="font-bold mb-2">الخصوصية والسلامة</p>
          <p className="text-sm text-white/80 leading-relaxed">
            لا نجمع أسماء الأطفال الحقيقية ولا صورهم ولا أرقام هواتفهم. يعتمد
            نظام الصفوف على أسماء مستعارة ورموز فقط، ويُحفظ تقدّم الطفل الفردي
            على جهازه. اعبر الشارع دائمًا برفقة شخص بالغ موثوق عند الحاجة.
          </p>
        </div>
      </div>
      <p className="border-t border-white/15 py-3 text-center text-xs text-white/60">
        مشروع تعليمي توعوي — فلسطين 🇵🇸
      </p>
    </footer>
  );
}
