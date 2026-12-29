# قُصاصة (Qusasa): ثيم سلة لأغلفة الجوال

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/qusasa-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**قُصاصة** ثيم لمتاجر أغلفة الجوال اللي عليها رسم. أول الصفحة لوحة كبيرة على طاولة قص، والزائر يحرّك الغلاف فوقها ويقص، ويبقى مكانه فاضي في اللوحة. مبني على ثيم سلة الجديد (React).

### التثبيت
1. من متجر ثيمات سلة: اختيار **قُصاصة لأغلفة الجوال** وتفعيله.
2. في **تخصيص الثيم > الصفحة الرئيسية** العناصر تجي جاهزة بالترتيب: قُصّ غلافك، الكاميرا تاكل من الرسمة، المنتجات، رسمة على جوالين، مين رسمها؟

### انتبه لشيئين قبل ما تنشر
1. **صور منتجاتك.** الثيم يرسم الغلاف والكاميرا حول صورة المنتج، فالصورة لازم تكون **الرسمة نفسها بدون جوال** (طولية، مثلاً 1200×2400). لو صورك فيها جوال جاهز، طفّ خيار **"صور منتجاتي رسمات بدون جوال"** من إعدادات الثيم.
2. **رقم القصّة ما يوصل مع الطلب لحاله.** الزائر ينسخه (مثل `2-43-18`) ويلصقه في ملاحظات الطلب. وعشان تشوف نفس القصّة افتح متجرك وبآخر الرابط `#cut=2-43-18`.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| قُصاصة: قُصّ غلافك من اللوحة | الزائر يسحب الغلاف فوق اللوحة ويقص، ويطلع له رقم القصّة وزر الطلب | لين ٣ لوحات: الاسم، الصورة، رابط المنتج |
| قُصاصة: الكاميرا تاكل من الرسمة (الأداة) | نفس الرسمة على ٤ أشكال كاميرات، واللي يختاره الزائر يتغيّر في كل أغلفة المتجر | الصورة، اسم كل كاميرا وسطرها |
| قُصاصة: رسمة على جوالين | رسمة وحدة نصها على جوال ونصها على الثاني، والزائر يفصلهم | الصورة، الكلام، الرابط |
| قُصاصة: مين رسمها؟ | طاولات الرسامين من فوق، وكل وحدة تودي لشغل صاحبها | الاسم، السطر، الصورة، الرابط |

- أشكال الكاميرات عامة، مو مقاس جوال معيّن. مقاسات القص الحقيقية تجي من المصنع.
- على الكمبيوتر، الغلاف يتحرك بأسهم لوحة المفاتيح بعد.

### الخط والألوان
- **Blaka** للعناوين و**Vazirmatn** للقراءة (مرفقين، رخصة OFL). وفي إعدادات الثيم خيار يرجّع خط المتجر.
- الألوان: برتقالي المقص #FF5A1F، طاولة القص #131313، أصفر #FFF200، أبيض.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ غلاف. الأسعار والأوصاف وأسماء الرسامين للعرض. وكل الصور مولّدة بالذكاء الاصطناعي، والتفاصيل في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Qusasa** (1.0.0, "a cutting") is a Salla theme for shops that sell illustrated phone cases.
Blocks: **Cut your case** (slide a case over a painting, cut, the hole stays; every cut has a code), **What the camera eats** (one drawing under four camera layouts; the shopper's choice changes every case in the store), **One picture, two phones**, **Who drew it?** (artists' desks).

Two things to know before you open the shop. The theme draws the case and camera around flat artwork, so if your product photos already show a phone, switch off "صور منتجاتي رسمات بدون جوال" in the theme settings. And the code of a cut is not attached to the order by itself: the shopper pastes it in the order notes, and you see the same cut by adding `#cut=2-43-18` to your store address. Camera layouts are general shapes, not exact models. Fonts: Blaka and Vazirmatn (bundled, OFL). All demo pictures are AI-generated and the studios are made up; see IMAGE-CREDITS.md. Support: WhatsApp link on the theme page.
