# پیاده‌سازی سئو وب‌سایت پیچیدی

این سند نتیجه ممیزی و پیاده‌سازی سئوی فنی، معنایی و بهینه‌سازی برای موتورهای مولد روی وب‌سایت `Pichidi-Website` است. فریم‌ورک Next.js 15.5.6 با App Router است. تنها صفحه ایندکس‌شونده، صفحه اصلی فارسی و راست‌به‌چپ است. بخش‌ها با لنگر روی همان URL هستند، نه مسیر جدا.

وضعیت هر مورد با یکی از این برچسب‌ها مشخص شده است:

- **Implemented:** در کد و بیلد پروداکشن وجود دارد.
- **Tested:** روی خروجی بیلد پروداکشن بررسی شده است.
- **Not yet verified:** پیاده شده یا تصمیم‌گیری شده، ولی با ابزار خارجی یا محیط واقعی تأیید نشده است.
- **Blocked:** به داده یا تنظیمات بیرون از کد وابسته است.

هیچ ادعایی درباره ایندکس شدن در گوگل، استناد مدل‌های زبانی، یا بهبود Core Web Vitals در این سند نیست. این موارد اندازه‌گیری نشده‌اند.

## 1. ممیزی اولیه

| مسئله | شدت | محل | اقدام |
|---|---|---|---|
| نبود `metadataBase`، canonical، Open Graph و Twitter Card | Critical | `app/layout.tsx` | Implemented |
| نبود `robots.txt` و sitemap | Critical | ریشه App Router | Implemented |
| نبود JSON-LD | Critical | صفحه اصلی | Implemented |
| ایندکس‌پذیر بودن خرید و پرداخت | Critical | `/checkout` و `/payment/*` | Implemented، `noindex` |
| آمار ساختگی در نوار آمار (۵۰۰ کسب‌وکار، ۱۵۰۰۰ نیرو، ۲ میلیون تردد، ۹۹٪) | Critical | `StatsStrip` | Implemented؛ اعداد حذف شدند |
| پاسخ FAQ که تعداد شیفت را نامحدود می‌گفت | High | `faq.ts` | Implemented |
| لینک‌های `#` در فوتر و ایمیل `info@example.com` | High | فوتر | Implemented |
| قیمت‌ها فقط بعد از جاوااسکریپت کلاینت | High | بخش تعرفه | Implemented؛ واکشی سرور با revalidate سیصدثانیه‌ای |
| H1 شعار برند است و تعریف محصول کنار آن کم بود | Medium | هیرو | Implemented؛ یک پاراگراف تعریفی اضافه شد، H1 حفظ شد |
| نبود تصویر Open Graph | High | — | Implemented |
| پروفایل اجتماعی با `href="#"` | High | فوتر | Implemented؛ لینک جعلی حذف شد و `sameAs` اضافه نشد |
| نبود `llms.txt` | Medium | — | Implemented |
| فونت TTF کامل به‌جای woff2 زیرمجموعه‌شده | Medium | `src/lib/fonts.ts` | Remaining |
| نام فایل تصویر هیرو با فاصله | Low | `public/images/charactor/` | Remaining |
| ریدایرکت www و HTTP به HTTPS | High | هاست | Blocked؛ در کد دامنه canonical ثابت است |
| نمره Lighthouse و فیلد داده Core Web Vitals | High | — | Not yet verified |

معماری دیده‌شده پیش از تغییر:

- رندر صفحه اصلی استاتیک با امکان بازتولید. صفحه خرید و پرداخت داینامیک هستند.
- `lang="fa"` و `dir="rtl"` از قبل درست بود.
- یک H1 در هیرو وجود داشت. عنوان بخش‌ها `h2` هستند.
- جستجوی سایت وجود ندارد، پس `SearchAction` اضافه نشد.
- تلفن تأییدشده در فوتر: `09136900677`. نشانی دفتر، ایمیل سازمانی و URL شبکه اجتماعی تأییدشده در کد وجود نداشت.
- دامنه تولید که در کد دمو استفاده شده: `https://pichidi.ir`. اگر `NEXT_PUBLIC_SITE_URL` روی localhost یا غیر HTTPS باشد، canonical همچنان `https://pichidi.ir` می‌ماند.

## 2. معماری متادیتا

فایل‌های مرکزی:

- `src/lib/seo/site.ts` نام، توضیح، تلفن، لوگو و دامنه canonical
- `src/lib/seo/metadata.ts` متادیتای صفحات تراکنشی
- `src/lib/seo/jsonld.ts` گراف Schema.org
- `app/layout.tsx` متادیتای پیش‌فرض
- `app/robots.ts` و `app/sitemap.ts`
- `public/og/*.png` تصاویر ثابت اشتراک‌گذاری

عنوان پیش‌فرض: «پیچیدی | نرم‌افزار حضور و غیاب آنلاین». قالب عنوان صفحات دیگر `%s | پیچیدی` است. صفحات تراکنشی عنوان را absolute می‌دهند تا برند دو بار تکرار نشود.

هر صفحه ایندکس‌شونده یک عنوان دارد، چون فقط صفحه اصلی ایندکس می‌شود. صفحات خرید و پرداخت عنوان و توضیح جدا دارند و `noindex, nofollow` هستند.

## 3. Canonical

- **Implemented / Tested** روی HTML بیلد صفحه اصلی: `https://pichidi.ir`
- بدون اسلش انتهایی، هم‌راستا با `trailingSlash: false` پیش‌فرض Next.js
- صفحات تراکنشی canonical خودشان را دارند و به صفحه اصلی اشاره نمی‌کنند
- پارامترهای `plan` و `payment` داخل canonical نیستند
- localhost و پیش‌نمایش در canonical استفاده نمی‌شود

**Not yet verified:** رفتار واقعی ریدایرکت هاست بین `http`/`https` و `www`/`pichidi.ir`. این را باید لایه میزبانی یکسان کند. کد فقط URL ترجیحی را اعلام می‌کند.

## 4. robots.txt

**Implemented / Tested** در `.next/server/app/robots.txt.body`.

- `User-Agent: *` اجازه `/` و منع `/api/`
- خزنده‌های جستجو و پاسخ زنده صریحاً همان قاعده را دارند: Googlebot، Bingbot، Applebot، OAI-SearchBot، ChatGPT-User، PerplexityBot، Perplexity-User، Claude-SearchBot
- خزنده‌های آموزش مدل منع شده‌اند: GPTBot، Google-Extended، CCBot، anthropic-ai، ClaudeBot، Bytespider
- `Sitemap: https://pichidi.ir/sitemap.xml`
- `Host: https://pichidi.ir`

`Google-Extended` آموزش Gemini است و Googlebot را مسدود نمی‌کند. خرید و پرداخت با robots.txt بسته نشده‌اند تا برچسب `noindex` دیده شود. robots.txt جای noindex استفاده نشده است.

این انتخاب آموزش مدل یک تصمیم محصولی است. اگر لازم باشد پیچیدی داخل داده آموزشی بماند، باید قاعده منع همان بات‌ها برداشته شود. این کار رتبه یا استناد را تضمین نمی‌کند.

## 5. Sitemap

**Implemented / Tested.** فقط `https://pichidi.ir`.

لنگرها (`/#pricing` و بقیه) URL جدا نیستند. خرید، پرداخت، API و صفحات noindex داخل sitemap نیستند. `lastmod` عمداً نیست، چون تاریخ ویرایش محتوا از یک CMS نمی‌آید و تاریخ ساخت بیلد به‌عنوان تاریخ محتوا دقیق نمی‌بود.

## 6. Open Graph، آیکون‌ها و فایل‌های استاتیک

تصویر اشتراک‌گذاری فایل PNG واقعی در `public/og` است، نه مسیر داینامیک `opengraph-image`. لوگو همان واژه‌نشان `public/images/hero/پیچیدی.svg` است. نماد همان `public/images/charactor/pichidi-avatar-3.png` است. رنگ‌ها `#063A6B`، `#0A4C8B` و `#F6C86A` هستند. متن با فونت ایران‌یکان پروژه و جهت راست‌به‌چپ نوشته شده است.

| فایل | اندازه | استفاده |
|---|---|---|
| `public/og/pichidi-brand.png` | 1200×630 PNG | پیش‌فرض سایت و صفحه‌های خرید و پرداخت |
| `public/og/pichidi-landing.png` | 1200×630 PNG | صفحه اصلی |
| `public/og/pichidi-pricing.png` | 1200×630 PNG | فایل عمومی تعرفه. به `og:image` صفحه جدا وصل نیست، چون تعرفه بخش `#pricing` همان صفحه اصلی است |
| `app/favicon.ico` و `public/favicon.ico` | همان تصویر قبلی، با اندازه‌های ۱۶ تا ۲۵۶ | آیکون مرورگر. طرح عوض نشده، فقط در فایل‌های دیگر مقیاس شده است |
| `public/favicon.svg` | SVG با نماد ۳۲ پیکسلی | آیکون برداری |
| `public/icon.png` | 512×512 PNG | آیکون اصلی |
| `public/icons/favicon-16.png` | 16×16 | favicon |
| `public/icons/favicon-32.png` | 32×32 | favicon |
| `public/icons/apple-touch-icon.png` | 180×180 | اپل |
| `public/icons/android-chrome-192.png` | 192×192 | مانیفست |
| `public/icons/android-chrome-512.png` | 512×512 | مانیفست |
| `public/icons/android-chrome-maskable-512.png` | 512×512 | مانیفست، purpose برابر maskable |
| `public/icons/mstile-150.png` | 150×150 | `public/browserconfig.xml` |
| `public/site.webmanifest` | — | نام، رنگ و آیکون‌ها |
| `public/robots.txt` تولید نمی‌شود | — | `app/robots.ts` همان را در `/robots.txt` می‌سازد |
| `public/sitemap.xml` تولید نمی‌شود | — | `app/sitemap.ts` همان را در `/sitemap.xml` می‌سازد |
| `public/llms.txt` | — | از قبل موجود است |

پیش‌نمایش فیسبوک، ایکس و لینکدین **Not yet verified** است. به کش آن شبکه‌ها و استقرار روی دامنه عمومی وابسته است.

## 7. Schema.org

گراف در HTML اولیه صفحه اصلی، یک‌بار:

| نوع | نقش |
|---|---|
| Organization | نام پیچیدی، نام جایگزین Pichidi، URL، لوگو، توضیح، تلفن و ContactPoint |
| WebSite | نام، زبان `fa`، ناشر. بدون SearchAction |
| SoftwareApplication | دسته BusinessApplication، وب و اندروید و iOS، فهرست امکانات واقعی |
| WebPage + FAQPage | صفحه اصلی و شش پرسش قابل‌مشاهده |

**عمداً اضافه نشده:**

- `aggregateRating` و `Review`
- `sameAs` (لینک شبکه اجتماعی واقعی وجود ندارد)
- نشانی پستی و ایمیل
- `SearchAction`
- BreadcrumbList (صفحه اصلی سلسله‌مراتبی غیر از خودش ندارد)
- hreflang (سایت فقط فارسی است)

Offer فقط وقتی به HTML و JSON-LD می‌آید که `GET /plans` در زمان ساخت یا revalidate جواب بدهد. قیمت، نام، ارز و `durationDays` از همان پاسخ است. در بیلد بررسی‌شده چهار پیشنهاد بود: رایگان ۰، پایه ۲۹۰۰۰۰، رشد ۵۹۰۰۰۰، حرفه‌ای ۹۹۰۰۰۰، همگی `IRT` و مدت ۳۰ روز. اگر API در دسترس نباشد، Offer حذف می‌شود و قیمت جعلی نوشته نمی‌شود.

ارز ذخیره‌شده در محصول `IRT` است. این کد در ISO 4217 استاندارد گوگل نیست. بنابراین این Offer برای rich result گوگل **ادعا نشده** است. اعتبارسنجی Google Rich Results Test و Schema.org Validator روی URL عمومی **Not yet verified** است. JSON بیلد parse شد و نوع‌ها و تعداد FAQ بررسی شد.

قیمت‌های همان بیلد در HTML قابل‌مشاهده هم بودند (`۲۹۰`، «رایگان»، «پایه»، «حرفه‌ای»).

## 8. GEO و موجودیت

تعریف ثابت محصول، در هیرو، فوتر، متا، JSON-LD و `public/llms.txt`:

پیچیدی نرم‌افزار حضور و غیاب آنلاین برای کارفرماست. ثبت ورود و خروج با اپلیکیشن موبایل، موقعیت مکانی یا تشخیص چهره انجام می‌شود. کارفرما لوکیشن، شیفت و گزارش را در پنل وب می‌بیند. اشتراک‌ها یک‌ماهه هستند و سقف هر پلن روی خود پلن است.

اصلاح‌های محتوایی:

- نوار آمار دیگر عدد نمونه نشان نمی‌دهد. چهار واقعیت محصولی نشان می‌دهد: بدون دستگاه، لوکیشن‌محور، شیفت و گزارش، اشتراک ماهانه.
- عنوان تعرفه: «تعرفه‌های ماهانه».
- پاسخ شیفت در FAQ و متن «چطور کار می‌کند» سقف پلن را می‌گویند، نه نامحدود بودن.
- «نامحدود» فقط جایی می‌ماند که بک‌اند `isUnlimited` را true برگرداند.
- لینک‌های فوتر به `#features`، `#location`، `#ai`، `#how`، `#pricing`، `#faq`، `#demo`، `#compare` و `tel:` می‌روند.
- فوتر `id="contact"` دارد تا لینک ناوبری «ارتباط با ما» به بخش واقعی برسد.
- ایمیل نمونه و لینک‌های قوانین/حریم خصوصی که صفحه نداشتند حذف شدند. صفحه حقوقی جدید ساخته نشد.

`llms.txt` معرفی محصول و URLهاست. در خود فایل نوشته شده که عامل رتبه‌بندی رسمی نیست. قیمت در آن تکرار نشده و به بخش تعرفه ارجاع شده است.

**Not yet verified:** اینکه هیچ موتور پاسخ‌گویی پیچیدی را ایندکس یا نقل کرده باشد.

## 9. آن‌پیج، تصویر، دسترس‌پذیری

- یک H1 در صفحه اصلی. **Tested** در HTML بیلد.
- alt لوگوی هدر: «لوگوی پیچیدی». alt تصویر هیرو: «نماد پیچیدی، نرم‌افزار حضور و غیاب آنلاین». تصویر هیرو `priority` و `sizes` دارد.
- پاسخ FAQ در DOM می‌ماند، حتی وقتی بسته است. دکمه پرسش `aria-expanded` دارد.
- رنگ لینک ستون فوتر روی پس‌زمینه سرمه‌ای به سفید تغییر کرد تا کنتراست قابل‌خواندن باشد.
- دکمه بازگشت به بالا `type="button"` است.

باقی‌مانده تصویر: نام فایل `Cute Robot Mascot with Sparkles.png` هنوز توصیفی و بدون فاصله نیست. تغییر نام به بیلد و کش تصویر وابسته است و در این مرحله انجام نشد.

## 10. عملکرد

**Implemented، بدون ادعای بهبود نمره:**

- اسکریپت گفتینو از `afterInteractive` به `lazyOnload` منتقل شد تا روی مسیر اولیه رندر کمتر مزاحم باشد.
- شمارنده انیمیشنی آمار و وابستگی آن بخش به Framer Motion حذف شد.
- واکشی تعرفه در سرور است تا قیمت برای خزنده در HTML باشد. revalidate برابر ۳۰۰ ثانیه است. صفحه اصلی در بیلد `○` با Revalidate پنج دقیقه بود.

اندازه First Load JS صفحه اصلی در بیلد Next.js 15.5.6 حدود ۲۴۱ کیلوبایت گزارش شد. این عدد LCP، INP یا CLS نیست.

**Not yet verified:** Lighthouse، PageSpeed Insights و فیلد داده CrUX، هم موبایل و هم دسکتاپ. حالت development برای این سنجش استفاده نشده است.

## 11. زبان و امنیت URL

- فارسی تنها زبان است. hreflang اضافه نشده است.
- `lang="fa"` و `dir="rtl"` باقی است.
- viewport و `theme-color` در متادیتا هستند.
- charset را خود Next در HTML می‌گذارد. **Tested:** `charset=utf-8`.

**Blocked:** اجبار HTTPS و انتخاب نهایی بین www و بدون www در وب‌سرور یا CDN. تا وقتی آن ریدایرکت روی هاست نباشد، تگ canonical به‌تنهایی جلوی نسخه تکراری را نمی‌گیرد.

## 12. اعتبارسنجی انجام‌شده

روی بیلد `next build --turbopack` که با موفقیت تمام شد:

- `robots.txt` و `sitemap.xml` تولید شدند و دامنه آن‌ها `https://pichidi.ir` بود.
- HTML صفحه اصلی title، description، canonical، robots، Open Graph، Twitter و یک بلوک JSON-LD داشت.
- گراف چهار موجودیت داشت. شش پرسش FAQ بود. `aggregateRating` و `SearchAction` نبود.
- آمار ساختگی، ایمیل example.com، لینک `href="#"` و جمله قدیمی «تعداد شیفت‌ها محدودیتی نداره» در HTML نبود.
- چهار Offer با مدت ۳۰ روز از API داخل JSON-LD و نشانه‌های همان قیمت‌ها در HTML بودند.

روی `next start` محلی، بعد از همان بیلد:

- `/` وضعیت ۲۰۰، `index, follow`، canonical برابر `https://pichidi.ir`
- `/checkout` و `/checkout?plan=basic` وضعیت ۲۰۰، `noindex, nofollow`، canonical برابر `https://pichidi.ir/checkout` بدون پارامتر
- `/payment/success`، `/payment/failed` و `/payment/mock` وضعیت ۲۰۰ و `noindex, nofollow` با canonical خودشان
- `/robots.txt`، `/sitemap.xml` و `/llms.txt` وضعیت ۲۰۰. تنها نشانی sitemap برابر `https://pichidi.ir` است
- تصاویر ثابت اشتراک‌گذاری و آیکون‌ها از `public` با وضعیت ۲۰۰ سرو می‌شوند. جزئیات در بخش ۶ است.

**Not yet verified:**

- Google Rich Results Test و validator.schema.org روی URL عمومی
- پیش‌نمایش شبکه اجتماعی در فیسبوک، ایکس یا لینکدین
- Lighthouse و Core Web Vitals
- پاسخ همین مسیرها روی هاست عمومی `https://pichidi.ir` بعد از استقرار. سنجش بالا روی سرور محلی پروداکشن بوده است.

## 13. اصلاح نوع برای امکان بیلد

`src/lib/api/auth/mutations.ts` یک خطای نوع از قبل داشت و `next build` را متوقف می‌کرد. مقدار نشست قبل از `setQueryData` در متغیر `AuthSession` قرار گرفت. رفتار زمان اجرا همان ذخیره نقش و کاربر در کش است.

## 14. گام‌های بعدی

1. روی هاست، HTTP را به HTTPS و میزبان غیرترجیحی را به `https://pichidi.ir` ریدایرکت کنید.
2. بعد از استقرار، Rich Results Test، sitemap در Search Console، و یک بار Lighthouse موبایل و دسکتاپ روی بیلد پروداکشن را اجرا کنید. نتایج را در همین سند بنویسید.
3. اگر ایمیل سازمانی، نشانی یا پروفایل اجتماعی واقعی دارید، به فوتر، Organization و `llms.txt` اضافه شود. تا آن زمان حدس زده نشود.
4. فونت را به woff2 زیرمجموعه‌شده تبدیل کنید.
5. نام فایل تصویر هیرو را به یک نام کوتاه و بدون فاصله عوض کنید.
6. اگر تصمیم محصولی این است که داده آموزشی مدل‌ها هم پیچیدی را ببینند، منع GPTBot و بقیه در `app/robots.ts` بازنگری شود.
