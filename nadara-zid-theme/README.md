# نَضارة (Nadara): ثيم زد لمتاجر العناية بالبشرة

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/nadara-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**نَضارة** ثيم بأسلوب مجلة فنية: ورق خوخي، بني كاكاو، طيني وأخضر مريمية، وعناوين كبيرة بخط Markazi Text العريض مع IBM Plex Sans Arabic للنص. الغلاف فيه فهرس العدد وصورة طولية بقوس وصورة قوام دائرية. أداة "اختبار نوع البشرة": أربعة أسئلة واحد ورا الثاني، وبعدها نوع البشرة (دهنية، مختلطة، جافة، حساسة، عادية) وروتين الصباح والمساء خطوة بخطوة، كل خطوة رابط بحث في المتجر، والنتيجة تنحفظ للزيارة الجاية. و"قاموس المكونات": ست دوائر قوام، كل وحدة تفتح صفحة المكون (وش يسوي، متى، يناسبه، لا تخلطينه مع، التركيز) ورابط لمنتجاته. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `nadara-zid-theme.zip` من حساب شركاء زد (أو اختاري **نضارة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: نضارة: الغلاف، نضارة: اختبار نوع البشرة، المنتجات، نضارة: قاموس المكونات، نضارة: قواعد الروتين. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| نضارة: الغلاف | عنوان كبير، فهرس العدد (٣ أسطر بروابط)، صورة طولية بقوس، صورة قوام دائرية، وملصق دائري | العنوان، الوصف، الزر، الفهرس، الصورتين، نص الملصق |
| نضارة: اختبار نوع البشرة (الأداة) | أربعة أسئلة ثم نوع البشرة وروتين الصباح (غسول، سيروم، مرطب، واقي) والمساء (غسول، علاج، مرطب) | أنواع البشرة، الهموم، رابط البحث، الصورة، الملاحظة |
| نضارة: قاموس المكونات | ست دوائر قوام كتبويب، وصفحة لكل مكون فيها الاستخدام والتوافق والتركيز ورابط للمنتجات | المكونات (سطر لكل مكون)، ست صور، نص ورابط البحث |
| نضارة: قواعد الروتين | مساحة داكنة فيها صورة بتعليق، اقتباس كبير، وثلاث قواعد مرقمة | الاقتباس، القواعد، الصورة، التعليق |

- أنواع البشرة والهموم: لا تغيرين المفتاح الإنجليزي في أول السطر (oily, combo, dry, sensitive, normal و acne, spots, dull, lines, red) لأن الاختبار يحسب عليه. كلمة البحث تفتح `/products?q=` فخليها موجودة في أسماء المنتجات.
- قاموس المكونات: اسم المكون نفسه كلمة البحث، فاكتبيه بنفس الطريقة في وصف المنتج.
- الاختبار اقتراح عناية عام وليس تشخيص، والملاحظة تحت النتيجة تقول هذا. خليها.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام نضارة.

### الخط والألوان
- **Markazi Text** العريض للعناوين و**IBM Plex Sans Arabic** للنص (Google Fonts، رخصة OFL).
- الألوان: خوخي #F6E7DA، ورقي #FFF8F1، بني كاكاو #2E1A14، طيني #B4492B، مريمية #6F7F52، وردي ترابي #EBC3AE.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Nadara** (1.0.0, a fresh glow) is an artful editorial Zid theme (Vitrin, growth-theme) for skincare stores: peach paper, cocoa ink, clay and sage, big Markazi Text Bold headlines with IBM Plex Sans Arabic. Sections: **Cover** (headline, issue index, arched portrait photo, round texture photo, clay sticker), **Skin type quiz** (four questions → skin type plus a morning and evening routine, each step a store search link, saved in localStorage), **Ingredient glossary** (six round texture tabs → what it does, when, pairs with, avoid with, strength, products link) and **Routine rules** (dark spread with a pull quote and three numbered rules).
Fonts: Markazi Text Bold for headings and IBM Plex Sans Arabic for text (Google Fonts, OFL). Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/nadara-zid-theme/store/
