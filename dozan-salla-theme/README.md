# دوزان (Dozan): ثيم سلة للأعواد والآلات التقليدية

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/dozan-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**دوزان** ثيم لمتاجر الأعواد والآلات الموسيقية التقليدية. الصفحة تفتح على عود كبير، وأوتاره تطلع صوت وتهتز تحت يد الزائر. مبني على ثيم سلة الجديد (React).

### التثبيت
1. من متجر ثيمات سلة: اختيار **دوزان للآلات الموسيقية** وتفعيله.
2. في **تخصيص الثيم > الصفحة الرئيسية** العناصر تجي جاهزة بالترتيب: عود تعزف عليه، دوزن عودك، المنتجات، المقامات، أي وتر انقطع؟

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| دوزان: عود تعزف عليه | عود كبير، والزائر يضغط على وتر أو يمرّر عليها كلها | الكلام، الأزرار |
| دوزان: دوزن عودك (الأداة) | يسمع عود الزائر من المايك ويقول له شدّه أو ارخِه، لكل وتر. واللي ما عنده عود يلفّ الملاوي بأذنه | عربي، عراقي، تركي |
| دوزان: المقامات | "صُنع بسحرك": كل حرف مقام، ينسمع وتطلع أماكن الأصابع على الزند | وصف كل مقام |
| دوزان: أي وتر انقطع؟ | الزائر يضغط الوتر اللي انقطع، ويطلع له زر يشتري هذا الوتر بس، أو الطقم كامل | رابط كل وتر، ورابط الطقم |

- **الصوت** محسوب داخل المتصفح، مو تسجيل عود حقيقي. ما يشتغل شي قبل ما يضغط الزائر.
- **المايك** ما يفتح إلا لما يضغط الزائر الزر ويوافق. الصوت ينحسب على جهازه وما ينرسل لأي مكان.
- **نوع كل وتر** (نايلون أو ملفوف) مكتوب كمثال. لازم يتغير حسب الأطقم اللي تبيعونها.
- **أرباع المقامات متساوية** في الصوت. العازفين يرفعونها وينزلونها حسب المدرسة، والملاحظة مكتوبة تحت القسم.

### الخط والألوان
- **Noto Nastaliq Urdu** للعناوين و**Tajawal** للقراءة (مرفقة، رخصة OFL). وفي إعدادات الثيم خيار يرجّع خط المتجر.
- الألوان: أخضر #2F6B56، أصفر خشب التنوب #F4DCA6، أسود #0F1614، أبيض.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج. الأسعار والأوصاف للعرض. وكل الصور مولّدة بالذكاء الاصطناعي، والتفاصيل في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Dozan** (1.0.0, "tuning") is a Salla theme for shops that sell ouds and traditional instruments.
Blocks: **The oud you can play** (a full-width oud whose six strings sound and shake under the pointer or finger), **Tune your oud** (listens through the microphone and says tighten or loosen for each string, in Arabic, Iraqi or Turkish tuning; without an oud, turn the pegs by ear), **The maqams** (the eight maqams of the "صنع بسحرك" mnemonic, heard and shown as finger spots on the neck), **Which string broke?** (press the string that snapped and buy just that one, or the full set).
Install it from the Salla theme store, then open the home page editor: the blocks are already in order. All sound is computed in the browser, not recorded, and nothing plays before a press. The microphone opens only when the shopper asks for it, and the audio never leaves their device. String materials are examples: change them to match the sets you sell. Quarter tones are equal-tempered; players shift them by school. Fonts: Noto Nastaliq Urdu and Tajawal (bundled, OFL). All demo pictures are AI-generated; see IMAGE-CREDITS.md. Support: WhatsApp link on the theme page.
