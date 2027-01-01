# طيّة (Tayya): ثيم سلة لتغليف الهدايا بالقماش

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/tayya-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**طيّة** ثيم لمتاجر تغليف الهدايا اللي يرجع يُستخدم. أول الصفحة قماش مفرود وفوقه هدية: الزائر يسحب أطرافه الأربعة للنص، فيطلع اسم صاحب الهدية على ظهر القماش. مبني على ثيم سلة الجديد (React).

### التثبيت
1. من متجر ثيمات سلة: اختيار **طيّة لتغليف الهدايا** وتفعيله.
2. في **تخصيص الثيم > الصفحة الرئيسية** العناصر تجي جاهزة بالترتيب: اطوِ القماش، المنتجات، أي مقاس يكفيها، حزّر وش داخلها، كم مرة بتهديها، المقاسات فوق بعض.

### انتبه لأربع أشياء قبل ما تنشر
1. **جرّب حاسبة المقاس على هدايا حقيقية.** حسابها تقريبي لهدية مستطيلة في نص قماش مربع. الأشكال الغريبة والأقمشة السميكة تختلف.
2. **اكتب أسعارك أنت** في عنصر "كم مرة بتهديها؟". ٨٩ للقماش و١٢ للورق أرقام مثال.
3. **الاسم والمقاس ما يوصلون مع الطلب.** ينحفظون في جهاز الزائر ويظهرون له في صفحة المنتج. لو تبي الاسم يوصلك، حط خانة نص في خيارات المنتج.
4. **زر "احفظ الصورة"** يشتغل لو صورة الهدية مرفوعة على متجرك. لو من موقع ثاني، ممكن ما يحفظ.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| اطوِ القماش (الواجهة) | أربع أطراف تنطوي ويطلع الاسم، وكل فتحة قماش ولون جديد | العنوان (كلمتين قصار أحلى)، صورة الهدية، النصوص |
| أي مقاس يكفيها | أصغر مقاس يغطي الهدية ويبقى منه للعقدة، مرسوم بمقياس واحد | مقاساتك، طول العقدة، لين ٦ هدايا جاهزة |
| حزّر وش داخلها | أربع هدايا ملفوفة تنفتح بالضغط | لين ٤: الاسم، السطر، صورتين، الرابط |
| كم مرة بتهديها؟ | كل مرة تطيح ورقة مكرمشة، وسعر المرة ينزل | سعر القماش وسعر الورق، النصوص |
| المقاسات فوق بعض (الأقسام) | مربعات بمقياسها الصحيح، كل مربع قسم | لين ٥: الاسم، المقاس، الرابط |

وفي صفحة كل منتج سطر يذكّر الزائر بالمقاس المناسب لهديته وباسم صاحبها، ويقدر يمسحه.

### من وين حساب المقاس؟
هندسة بسيطة: (أطول ضلع + الارتفاع + طول العقدة) × 1.414. النتيجة قريبة من [دليل مقاسات الفوروشيكي](https://nagamochishop.com/blogs/furoshiki/furoshiki-sizes-how-to-choose-size-wrapping)، وهو تقريبي مثلها.

### الخط والألوان
- **AQ Normal Sans** للعناوين والقراءة (مرفق، رخصة OFL). وفي إعدادات الثيم خيار يرجّع خط المتجر.
- الألوان: وردي #FF8FC0، أخضر #0B5A3C، زبدي #FFF1B8، أحمر #F4402C، أزرق #2038D8، ليلكي #D9C8FF، أصفر #FFE46B، حبر #14201A.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج للعرض، والتفاصيل في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Tayya** (1.0.0, "a fold") is a Salla theme for shops that sell reusable gift wrap.
Blocks: **Fold the cloth** (drag four corners in and the back spells the name of whoever gets the gift), **Which size** (the smallest cloth that covers and still ties, drawn to scale), **Guess the gift** (four wrapped gifts that open), **Once more** (a paper ball falls for every gift while the cloth gets cheaper each time), **Sizes on sizes** (departments as squares at true scale). Every product page reminds shoppers of the size and name they chose.

Before you open the shop: try the size finder on real gifts (it is an estimate for a box in the middle of a square cloth), write your own two prices, and add a text option to products if you need the name with the order, because the theme does not send it. Font: AQ Normal Sans (bundled, OFL). See IMAGE-CREDITS.md. Support: WhatsApp link on the theme page.
