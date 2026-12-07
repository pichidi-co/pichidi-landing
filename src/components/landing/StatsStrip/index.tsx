const FACTS = [
  { title: "بدون دستگاه", text: "ثبت با اپلیکیشن موبایل" },
  { title: "لوکیشن‌محور", text: "فقط داخل محدوده مجاز" },
  { title: "شیفت و گزارش", text: "ثابت، چرخشی یا شناور" },
  { title: "اشتراک ماهانه", text: "سقف هر پلن مشخص است" },
];

export function StatsStrip() {
  return (
    <section className="w-full py-6 sm:py-10" aria-label="خلاصه امکانات پیچیدی">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 rounded-[30px] sm:rounded-[40px] bg-gradient-to-r from-[#0A4C8B] to-[#063A6B] py-8 sm:py-10 shadow-2xl">
          {FACTS.map((fact, i) => (
            <div
              key={fact.title}
              className={`px-4 py-3 text-center ${
                i !== 0 ? "md:border-r md:border-white/15" : ""
              }`}
            >
              <p className="font-nozha text-2xl sm:text-3xl md:text-4xl text-secondary">{fact.title}</p>
              <p className="mt-2 text-xs sm:text-sm text-white/80">{fact.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
