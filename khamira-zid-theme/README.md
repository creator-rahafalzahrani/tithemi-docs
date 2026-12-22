# خَميرة (Khamira): ثيم زد للمخابز البيتية والأسر المنتجة

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/khamira-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**خَميرة** ثيم بأسلوب بوستر مخبز ريترو: ورق كريمي، أحمر كرز، وردي حلاوة، أصفر زبدة، نعناعي، وبني شوكولاتة، وخط Lalezar العريض بظل شوكولاتة مع Almarai للنص. الواجهة فيها شمس وردية ورا صورة الكيكة بإطار قوس، وختم دائري، وشريط تذكرة. أداة "رتب طلبك": مؤشر عدد الضيوف يختار مقاس الكيكة من قائمة التاجر ويرسمه بالحجم، وبعدها أيام الاستلام (تبدأ بعد أقل مدة وتتخطى يوم الإجازة) وأوقات الاستلام، وتذكرة فيها الملخص مع زر نسخ للصقه في ملاحظة الطلب ورابط لمنتج المقاس. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `khamira-zid-theme.zip` من حساب شركاء زد (أو اختاري **خميرة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: خميرة: الواجهة، خميرة: رتب طلبك، المنتجات، خميرة: المنيو، خميرة: من مطبخنا. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| خميرة: الواجهة | عنوان عملاق بظل، صورة كيكة بإطار قوس فوق شمس وردية، ختم دائري، صورة صغيرة، وشريط تذكرة | السطر الصغير، العنوان، الوصف، الزرين، الختم، شريط التذكرة، الصورتين |
| خميرة: رتب طلبك (الأداة) | عدد الضيوف يختار المقاس ويرسمه، أيام الاستلام، الأوقات، وتذكرة الملخص بزر نسخ ورابط المقاس | المقاسات، أكثر عدد ضيوف، أقل مدة قبل الاستلام، كم يوم يُعرض، يوم الإجازة، الأوقات، الملاحظة، الصورة |
| خميرة: المنيو | لوحة منيو كريمية بإطار مزدوج وأسعار بنقاط، وثلاث صور دائرية | السطر الصغير، العنوان، الأصناف، العملة، ثلاث صور |
| خميرة: من مطبخنا | صورة دائرية، جملة كبيرة، وثلاث شارات مثل أختام المخبز | السطر الصغير، الجملة، الشارات، الصورة |

- المقاسات: رتبيها من الأصغر للأكبر، وكل سطر `الاسم | القطر سم | أقل عدد | أكثر عدد | السعر يبدأ من | الرابط`. الأداة تختار أول مقاس يكفي عدد الضيوف.
- يوم الإجازة وأقل مدة قبل الاستلام تتحكم في الأيام اللي تطلع للعميل.
- الملخص ما ينضاف للطلب تلقائيا: العميل ينسخه ويلصقه في ملاحظة الطلب. خلي حقل الملاحظة مفعل في السلة.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام خميرة.

### الخط والألوان
- **Lalezar** للعناوين و**Almarai** للنص (Google Fonts، رخصة OFL).
- الألوان: كريمي #FFF1DC، أحمر كرز #D7263D، وردي #F7A9C4، أصفر زبدة #FFC857، نعناعي #9ED9C6، بني شوكولاتة #3B1E14.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Khamira** (1.0.0, leaven) is a retro bakery poster Zid theme (Vitrin, growth-theme) for home bakeries: cream paper, cherry red, candy pink, butter, mint and chocolate, Lalezar poster words with a chocolate offset shadow and Almarai. Sections: **Hero** (giant headline, cake photo in an arched frame over a pink sunburst, round stamp, ticket strip), **Plan your order** (guest slider → cake size from the merchant's list drawn to scale, pickup day chips after the shortest notice skipping the day off, pickup slots, a ticket summary with copy button and size link, saved in localStorage), **Menu board** (cream board with dotted price leaders and round photo stickers) and **From our kitchen** (round photo, big line, three stamp badges).
Fonts: Lalezar for headings and Almarai for text (Google Fonts, OFL). Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/khamira-zid-theme/store/
