# رَغوة (Raghwa): ثيم زد لصناديق الحلاقة والعناية

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/raghwa-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**رَغوة** ثيم لمتاجر الحلاقة والعناية، كل شي فيه مصور من فوق ومعه رقمه. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. فعّلي الثيم من متجر الثيمات في زد.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: صندوق كل شهر، وش داخلها؟، المنتجات، ثلاث دقايق.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| رَغوة: صندوق كل شهر (الأداة) | العميل يسحب على ست شهور ويشوف وش يوصله وبكم | لين ٦ قطع وصورها، كم حلاقة بالأسبوع، الزر |
| رَغوة: وش داخلها؟ | لين ٤ مكونات بصورها ونسبها | المكون ووظيفته ونسبته، الصور، القائمة الكاملة |
| رَغوة: ثلاث دقايق | خطوات الحلاقة، وعرض كل خطوة على قد وقتها | الخطوات والثواني |

- كل قطعة سطر واحد: `الاسم | السطر الصغير | كم حلاقة تكفي | السعر`. اكتبي ٠ في "كم حلاقة تكفي" للقطع اللي تنشرى مرة وحدة.
- الحساب: ينرسل اللي يغطي كل الحلاقات لين آخر الشهر، ناقص اللي انرسل قبله. ولو ما فيه شي ناقص ما ينرسل شي.
- **الأسعار ونسب المكونات للعرض.** حطي النسب الصحيحة من مصنعك، أو اتركي النسبة فاضية وتختفي.
- الثيم ما يخصم من أحد. الزر يودي لمنتج الاشتراك في متجرك.
- صور القطع: خلفية شفافة ومصورة من فوق، حول ١٠٠٠ بكسل.
- الأداة تشتغل بالماوس واللمس والكيبورد (الأسهم).
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام رَغوة.

### الخط والألوان
- العناوين **Shahab** والقراءة **Google Sans** (مرفقة مع الثيم، رخصة OFL في `assets/fonts/`).
- الألوان: ثلجي #E4EAF0، ليموني #DDE86A، أخضر هادي #9DBFAE، حبر #17211F.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. المصادر في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Raghwa** (1.0.0, "foam") is a Zid theme (Vitrin, growth-theme) for shaving, care and subscription boxes.
Sections: **The box, month by month** (say how often you shave, pull across six months, and only what is about to run out lands on the tray, with its price), **What is inside** (up to four ingredients with their job and share), **Three minutes** (each step as wide as its seconds).
One line per item: `name | small line | shaves it lasts | price`; 0 means bought once. Prices and shares are samples: use the true ones from your maker or leave the share empty. The theme does not bill; the button links to your subscription product. Merchant text is escaped; the tool works with mouse, touch and arrow keys. Fonts: Shahab and Google Sans (bundled, OFL). Photo sources are in IMAGE-CREDITS.md.
