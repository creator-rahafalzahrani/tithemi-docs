# قِماط (Qimat): ثيم سلة لهدايا المواليد المخصصة

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/qimat-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**قِماط** ثيم للّي يبيع هدايا مواليد عليها الاسم. الصفحة لحاف واحد، والعميل هو اللي يخيّطه: الاسم والتاريخ والساعة والوزن، كل واحد يصير جزء من النقشة. مبني على ثيم سلة الجديد (React).

### التثبيت
1. من متجر ثيمات سلة اختر **قِماط لهدايا المواليد** وفعّله.
2. من **تخصيص الثيم > الصفحة الرئيسية** تلقى العناصر جاهزة بالترتيب: لحاف البيبي، راجع الاسم، المنتجات، الاسم ما نزل؟، من مين الهدية؟
3. حط رابط منتج اللحاف في عنصر **لحاف البيبي** عشان يطلع زر الطلب.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| قِماط: لحاف البيبي (الأداة) | مثلث لكل ١٠٠ غرام، ومربعات بعدد يوم الميلاد، وشريط للشهر، وزهرة للساعة، وقطعة لكل حرف | الاسم والتاريخ اللي يطلعون أول، ورابط المنتج |
| قِماط: راجع الاسم حرف حرف | يفكك الاسم وينبّه على الحروف اللي تتشابه (ة و ه، ى و ي، أ و ا) | العنوان والملاحظة |
| قِماط: الاسم ما نزل؟ | يطلب اليوم ويرسل الاسم بعدين | الأيام وكلامها والصورة |
| قِماط: من مين الهدية؟ | أربع صور مخيّطة بين القماش | الاسم، السطر، الصورة، الرابط |

### كيف يوصلك التصميم؟
1. العميل يضغط **انسخ تصميمك** ويلصقه في ملاحظات الطلب. فعّل ملاحظات الطلب أو أضف خانة نص للمنتج.
2. النص فيه الاسم والتاريخ والوزن والألوان، ورابط.
3. افتح الرابط: يطلع لك نفس اللحاف، ومعه زر **نزّل ملف الطباعة** (ملف SVG).

- الملف رسم للطباعة أو لقص القماش. **مو ملف مكينة تطريز.** لو تبي DST أو غيره، حوّله ببرنامج التطريز.
- الثيم ما يحفظ بيانات البيبي عنده. كلها داخل الرابط.
- الأيام الجاهزة في "الاسم ما نزل؟" مثال. عدّلها على مواعيد متجرك.

### الخط والألوان
- **Lemonada** للعناوين و**Vazirmatn** للقراءة (مرفقين، رخصة OFL). وتقدر ترجع لخط المتجر من إعدادات الثيم.
- الألوان: كحلي #1E2A5A، طماطمي #E4472E، وردي #F5BFC4، كريمي #FAF7F0، فستقي #C9D98B.

### منتجات تجريبية
ملف `products.csv` فيه ١٠ منتجات. الأسعار للعرض. المصادر في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Qimat** (1.0.0, the cloth a newborn is wrapped in) is a Salla theme for shops that put a baby's name on gifts.
Blocks: **The birth quilt** (type the name, date, hour and weight, and a quilt is drawn from them), **Check the spelling** (letter by letter, with the spellings people mix up), **No name yet?** (order now, send the name later), **Who is it from?** (four gifts between quilt squares).
Shoppers copy their design as text with a link and paste it in the order notes. Open that link and you get the same quilt with a print file (SVG). It is a drawing for printing or cutting, not an embroidery machine file. The theme stores nothing about the baby; it all travels in the link. Fonts: Lemonada and Vazirmatn (bundled, OFL). Photo sources are in IMAGE-CREDITS.md. Support: WhatsApp link on the theme page.
