# قِرطاس (Qirtas): ثيم زد لمتاجر ورق وأدوات الخط العربي

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/qirtas-zid-theme/store/) · ![QR](qr.png) · الإصدار 1.0.0

## بالعربي

**قِرطاس** (اسم قديم للورق) ثيم هادئ بصور سفر من إسطنبول، مدينة الخطاطين: خلفية ضبابية فاتحة، أزرق البوسفور، حبر، ولمسة نحاسية واحدة، وكلمة ضخمة بخط Kufam فوق الصور. مبني على **Vitrin** (growth-theme) من زد، ومخصص لمتاجر الورق المقهّر وأقلام القصب والأحبار.

### التثبيت
1. ارفعي ملف `qirtas-zid-theme.zip` من حساب شركاء زد (أو اختاري **قرطاس** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي أقسام قرطاس بالترتيب: الواجهة، ورقة التمرين، المنتجات، رحلة التعلّم، من المدينة. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| قرطاس: الواجهة | صورة كاملة، بطاقة زجاجية فيها العنوان والوصف والزرين، محطات قصيرة، تعليق الصورة، وكلمة ضخمة | الصورة، الكلمة، السطر الصغير، العنوان، الوصف، الزرين، المحطات (سطر لكل محطة)، التعليق |
| قرطاس: ورقة التمرين (الأداة) | العميل يختار الخط وعرض سن قلمه (١ إلى ١٠ ملم). نحسب طول الألف (النقاط × عرض السن)، المسافة بين السطور، وكم سطر يطلع في ورقة A4، ونرسم الورقة قدامه ويقدر ينزلها ويطبعها بمقاس ١٠٠٪ | الخطوط (الاسم ونقاط الألف)، عرض السن الافتراضي، معامل المسافة بين السطور، الكلمات، الملاحظة، الصورة |
| قرطاس: رحلة التعلّم | أربع محطات مرقمة على خط (المفردات، المركّبات، السطر، اللوحة) بصورة ومدة وشرح | المحطات (الاسم، المدة، الشرح)، صورة لكل محطة، الزر |
| قرطاس: من المدينة | صورة عريضة، كلمة ضخمة، اقتباس في بطاقة زجاجية، وأرقام سريعة | الصورة، الكلمة، الاقتباس، القائل، الأرقام (رقم ونص) |

- الحساب: طول الألف = نقاط الخط × عرض السن. المسافة بين السطور = طول الألف × المعامل (الافتراضي ٢). عدد السطور على مساحة ٢٥٧ ملم من ورقة A4. تقريبي، والمقاييس تختلف بين المدارس.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام قرطاس.

### الخط والألوان
- العناوين بخط **Kufam** والنص **Noto Sans Arabic**.
- الألوان: ضباب #EEF0EC، أزرق البوسفور #1E4A5F، حبر #1C1C1C، نحاسي #D9A066.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. الصور حقيقية من Unsplash، شوفي [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Qirtas** (1.0.0, an old Arabic word for paper) is a calm travel-photo Zid theme (Vitrin, growth-theme) for calligraphy paper and tool stores, set in Istanbul: mist ground, Bosphorus blue, ink and one copper accent, with a giant Kufam word over the photos.
Sections: **Photo hero** (full-bleed photo, glass card, route stops, caption, giant word), **Practice sheet** (script + nib width -> alif height, line spacing and lines per A4, a live A4 preview and a printable SVG download), **Learning path** (four stations with photos and weeks), **From the city** (wide photo, giant word, quote, facts). Merchant text is escaped in every Qirtas section.
Fonts: Kufam (display), Noto Sans Arabic (text). Demo images are real Unsplash photos (Unsplash License), see IMAGE-CREDITS.md.
