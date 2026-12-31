# Mohamed Adel — Portfolio V3

صفحة بورتفوليو مبنية بـ **React 19 + Vite 8 + Tailwind CSS v4** — تصميم "warm ink" بخلفية متدرجة متحركة.

## التشغيل

```bash
npm install
npm run dev        # سيرفر التطوير — http://localhost:5173
npm run build      # بناء نسخة الإنتاج في dist/
npm run preview    # معاينة نسخة الإنتاج — http://localhost:4173
```

## المميزات

- **خلفية حية** (`Background.jsx`): تدرّج بنفسجي-داكن + 3 هالات لونية (برتقالي/بنفسجي/وردي) بتتحرك ببطء وبتتحرك مع الـ scroll، + Glow خفيف بيتبع الماوس على الديسكتوب.
- **Scroll parallax**: أي عنصر عليه كلاس `.parallax` بيتحرك مع الـ scroll بسرعة `--speed` (الهالات في كل قسم).
- **Scroll reveal**: كل العناصر بتظهر بـ fade + blur + rise، مع تأخير متدرج (`<Reveal delay={...}>`).
- **Scroll progress bar** فوق الصفحة + Scrollspy في النافبار.
- **Marquee** متحرك تحت الهيرو + شريط إحصائيات.
- **كروت بزرار Glow** بيتبع الماوس (`.spot` + `spotMove`).
- **منيو موبايل** بملء الشاشة + إغلاق بـ Escape أو الضغط على الخلفية.
- **نسخ للحافظة** لأرقام الشهادات والإيميل مع Toast.
- **فورم تواصل** يفتح تطبيق الإيميل برسالة جاهزة (mailto).
- يحترم `prefers-reduced-motion` بالكامل.

## هيكل المشروع

```
v3/
├── index.html                  # HTML + خطوط Google (Bricolage Grotesque / Inter / JetBrains Mono)
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── profile.png
└── src/
    ├── main.jsx
    ├── App.jsx                 # تركيب الأقسام + Background + ScrollProgress
    ├── index.css               # @theme + الخلفية + الأنيميشنز + utilities
    ├── data.js                 # كل المحتوى: النبذة، المهارات، المشاريع، الشهادات
    ├── hooks.js                # useScrolled · useActiveSection · spotMove
    └── components/
        ├── Background.jsx      # الخلفية الحية + الـ cursor glow
        ├── ScrollProgress.jsx  # الشريط فوق
        ├── Header.jsx          # نافبار + منيو موبايل
        ├── Hero.jsx            # الاسم + كارت ID أبيض + شريط الأرقام
        ├── Marquee.jsx         # الشريط المتحرك
        ├── About.jsx           # نبذة + تفاصيل + إحصائيات
        ├── Skills.jsx          # 3 مجموعات مهارات
        ├── Projects.jsx        # 3 مشاريع
        ├── ProjectVisuals.jsx  # نافذة Mockup لكل مشروع (CSS فقط)
        ├── Certifications.jsx  # 3 شهادات + Credential IDs
        ├── Contact.jsx         # بيانات التواصل + الفورم
        ├── Footer.jsx
        ├── Reveal.jsx          # غلاف Scroll reveal
        ├── SectionHeading.jsx  # عنوان القسم + الخط المتدرج المتحرك
        ├── CopyButton.jsx      # نسخ + Toast
        ├── Toast.jsx           # Context للإشعارات
        └── Icons.jsx           # أيقونات SVG
```

## تعديل المحتوى

- **النصوص والبيانات** كلها في `src/data.js` (النبذة، المهارات، المشاريع، الشهادات، الإيميل، اللينكات).
- **الألوان والخطوط** في `@theme` بأول `src/index.css` (`--color-accent` = البرتقالي، `--color-ink` = خلفية الصفحة).
- **الفورم** mailto فقط — مفيش سيرفر.

## التحليلات (Analytics)

مفعّل في `index.html` جوه `<head>`:

- **Google Analytics 4** — Measurement ID: `G-0PG2CPFF3X` (Stream: Portfolio Website)
- **Microsoft Clarity** — Project ID: `101q7ieqdtk` (Project: Mohamed Adel Portfolio)

كلهم شغل خلفي (`async`) — مفيش أي عنصر مرئي على الصفحة ومش بيأثروا على الأداء.
لو حابب تغيّرهم أو تشيلهم، شيل بلوكات `<!-- Google Analytics 4 -->` و `<!-- Microsoft Clarity -->` من `index.html`.

## الأداء (مهم)

الصفحة مضبوطة عشان الـ scroll يفضل 60fps حتى على الأجهزة الضعيفة:

- خلفية `.site-bg` = تدرجات CSS ثابتة فقط — **مفيش `filter: blur()` ولا `backdrop-filter` ولا `will-change`** ولا بلوبات متحركة.
- كل الحركات `transform/opacity` بس (compositor-friendly).
- الـ Scroll reveal: `opacity + 14px translate` لمدة 0.45 ثانية، وبيتفعّل بمجرد ما أي جزء من العنصر يظهر (`threshold: 0`)، بتأخير أقصى 130ms.
- القياس: متوسط الفريم أثناء الـ scroll الكامل للصفحة ≈ **16.8ms (60fps)**.

## النشر (GitHub Pages)

الموقع منشور مجانًا على GitHub Pages:

- **الرابط:** https://mohamedomda01030464-rgb.github.io/portfolio/
- **الريبو:** https://github.com/mohamedomda01030464-rgb/portfolio (Public)
- **`main`**: الكود المصدري — **`gh-pages`**: نسخة `dist` المبنية (اللي GitHub Pages بيقدمها)
- `vite.config.js` فيه `base: "/portfolio/"` — لازم يفضل كده طول ما الريبو اسمه `portfolio`.

للتحديث بعد أي تعديل: `npm run build` ثم ارفع محتوى `dist/` (مع ملف `.nojekyll`) على فرع `gh-pages`.

## ملاحظات تقنية

- Tailwind v4 بدون `tailwind.config.js` — الثيم كله في `@theme` جوه `index.css`.
- كل التفاعلات React + Web APIs بدون مكتبات إضافية (IntersectionObserver, rAF, Clipboard API).
- متوافق مع `file://` بعد البناء؛ التطوير/preview يحتاج سيرفر.