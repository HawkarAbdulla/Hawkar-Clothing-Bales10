// Lightweight storefront localization. Product titles/descriptions stay as entered in the catalog.
(function () {
    const dictionaries = {
        en: {
            "جل و بەرگی بالەی هاوکار": "Hawkar Bales Clothing",
            "جل و بەرگی بالەی هاوکار | جلوبەرگ و پێڵاو بە تاک": "Hawkar Bales Clothing | One-of-a-kind clothing and shoes",
            "فرۆشتنی تاک • کوالیتی زۆر باش": "One-off clothing • Excellent quality",
            "سەرەکی": "Home", "هەموو کاڵاکان": "All products", "پیاوان": "Men", "ئافرەتان": "Women", "ژنان": "Women", "منداڵان": "Kids",
            "پرسیار و گەیاندن": "FAQ & Delivery", "دەربارە": "About", "سەبەتە": "Cart", "سەبەتەی کڕین": "Shopping cart", "مێنۆ": "Menu", "ئەدمین": "Admin", "بەشی ئەدمین": "Admin panel",
            "هەموو ڕۆژێک کۆلێکشنی نوێ": "New collection every day", "کوالیتی زۆر باش": "Excellent quality", "کوالیتی زۆر باش بە تاک": "Excellent quality, sold individually",
            "هەڵبژێردراوترین براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە نرخێکی گونجاو. لە هەر مۆدێلێک تەنها دانەیەک بەردەستە و دووبارە نابێتەوە.": "Top global brands and rare, unique styles at a fair price. Just one piece is available per style; it will not be restocked.",
            "گەڕان بەناو کاڵاکان": "Browse products", "بۆچی ئێمە هەڵدەبژێریت؟": "Why choose us?", "هەموو پارچەکان بە وردی پشکنینیان بۆ کراوە و خاوێن کراونەتەوە.": "Every item is carefully inspected and cleaned.",
            "کاڵا بەردەستەکان": "Available products", "کلیک لەسەر هەر کاڵایەک بکە بۆ بینینی وێنەی زیاتر و وردەکارییەکان.": "Select a product to see more photos and details.", "بەشەکان": "Categories", "هەمووی": "All",
            "چاکەت و پالتۆ": "Jackets & coats", "تیشێرت و هودی": "T-shirts & hoodies", "پانتۆڵ": "Pants", "پێڵاو": "Shoes", "هودی": "Hoodie", "کراس و تیشێرت": "Shirts & T-shirts", "پاڵتۆ و ژاکەت": "Coats & jackets", "عەزی و ستایل": "Dresses & styles", "قاتی فەرمی": "Formal suits", "تراکسووت و وەرزشی": "Tracksuits & sportswear", "شۆرت": "Shorts", "ئێکسسوارات و جانتا": "Accessories & bags",
            "خشتەی قەبارەکان": "Size guide", "خشتەی قەبارەکان (Size Guide)": "Size guide", "جیاکردنەوە:": "Filter:", "گەڕان": "Search", "گەڕان بە کۆد، ناوی کاڵا یان قەبارە (1000000, L, 42)...": "Search by code, product name, or size (1000000, L, 42)...", "سڕینەوەی گەڕان": "Clear search",
            "هیچ کاڵایەک نەدۆزرایەوە": "No products found", "تکایە ناو یان قەبارەیەکی تر بنووسە، یان فلتەرێکی تر هەڵبژێرە.": "Try another name or size, or choose a different filter.",
            "تایبەتمەندییەکانی جل و بەرگی بالەی هاوکار": "Why shop with Hawkar Bales?", "هەڵبژێردراوترین براندە جیهانییەکان بە شێوەی تاک و نرخێکی گونجاو.": "Top global brands, sold individually at a fair price.", "تەنها دانەیەک لە هەر مۆدێلێک": "Only one piece of each style", "مۆدێلی نایاب و تایبەت کە دووبارە نابنەوە، ستایلێکی جیاوازت پێدەبەخشێت.": "Rare, unique styles that will not be repeated.",
            "گەیاندن بۆ هەموو شارەکان": "Delivery to all cities", "گەیاندنی خێرا بۆ هەموو شار و شارۆچکەکانی کوردستان و عێراق بە پارەدان لە کاتی وەرگرتن.": "Fast delivery throughout Kurdistan and Iraq. Pay on delivery.",
            "پرسیارە باوەکان و زانیاری گەیاندن": "FAQs & delivery information", "نرخی گەیاندن، کاتی گەیشتن بۆ شارەکان، و زانیاری گرنگ دەربارەی کڕین.": "Delivery fees, estimated arrival times, and important shopping information.", "نرخ و کاتی گەیاندن بۆ شارەکان": "Delivery fees and times by region", "شار / ناوچە": "City / region", "نرخی گەیاندن": "Delivery fee", "کاتی گەیشتن": "Estimated delivery",
            "هەموو کوردستان (هەولێر، سلێمانی، دهۆک، هەڵەبجە و قەزا و ناحییەکان)": "All Kurdistan (Erbil, Sulaymaniyah, Duhok, Halabja and surrounding areas)", "کەرکوک و شارەکانی تری عێراق (بەغدا، موسڵ، بەسڕە...)": "Kirkuk and other Iraqi cities (Baghdad, Mosul, Basra...)", "1 تا 2 ڕۆژ": "1 to 2 days", "2 تا 4 ڕۆژ": "2 to 4 days",
            "چۆن داواکاری تۆمار بکەم؟": "How do I place an order?", "دەتوانیت کاڵاکان زیاد بکەیتە سەبەتەوە و لە سەبەتەوە ناو و ناونیشانت بنێریت بۆ واتسئەپ، یان ڕاستەوخۆ کلیک لە دوگمەی واتسئەپی تەنیشت هەر کاڵایەک بکەیت.": "Add items to your cart and send your name and address via WhatsApp, or tap the WhatsApp button beside a product.",
            "پارەدان چۆن دەبێت؟": "How do I pay?", "پارەدان بە شێوەی کاشە لە کاتی وەرگرتنی کاڵاکەدا لە بەردەم ماڵی خۆت (Cash on Delivery).": "Pay cash when your order is delivered to your door (Cash on Delivery).", "ئایا دەتوانم کاڵا بگۆڕمەوە ئەگەر قەبارەکەم نەبوو؟": "Can I exchange an item if the size does not fit?", "بەهۆی ئەوەی کاڵاکانی بالە تاک دانەن، تکایە پێش داواکردن سەیری": "As each item is one of a kind, please check the", "بکە؛ ئەگەر کێشەیەک هەبێت دەتوانیت لە ماوەی ٢٤ کاتژمێردا پەیوەندیمان پێوە بکەیت.": "before ordering. If there is an issue, contact us within 24 hours.",
            "فرۆشتنی تاک بۆ جلوبەرگ و پێڵاوی بالە، براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە کوالیتی زۆر باش.": "One-off clothing and shoes from global brands, with rare styles and excellent quality.", "زانیاری گەیاندن": "Delivery information", "گەیاندن بۆ هەموو شارەکانی کوردستان و عێراق بەردەستە.": "Delivery is available to all cities in Kurdistan and Iraq.", "تۆڕە کۆمەڵایەتییەکان": "Social media", "هەموو مافەکان پارێزراون": "All rights reserved",
            "تاک دانە": "One of a kind", "وێنە": "photos", "قەبارە:": "Size:", "کۆد:": "Code:", "وردەکاری": "Details", "لە سەبەتەدایە": "In cart", "لە سەبەتەدایە (تاک دانە)": "In cart (one of a kind)", "زیادکردن بۆ سەبەتە": "Add to cart", "داواکردن لەڕێگەی واتسئەپ": "Order via WhatsApp", "داواکردن لە واتسئەپ": "Order via WhatsApp", "واتسئەپ": "WhatsApp",
            "داخستن": "Close", "پێشوو": "Previous", "دواتر": "Next", "تاک - کوالیتی زۆر باش": "One of a kind · Excellent quality", "وەسفی کاڵا:": "Product description:", "پشکنینی تەواوی بۆ کراوە و خاوێنە": "Fully inspected and clean", "گەیاندن بۆ هەموو شارەکان بەردەستە": "Delivery available to all cities", "قەبارەی جلوبەرگ": "Clothing sizes", "قەبارە": "Size", "سنگ": "Chest", "کەمەر": "Waist", "قەبارەی پێڵاو": "Shoe sizes", "درێژی پێ (سم)": "Foot length (cm)",
            "سەبەتەکەت بەتاڵە": "Your cart is empty", "کاڵای دڵخوازت هەڵبژێرە و زیادی بکە بۆ سەبەتە.": "Choose items you like and add them to your cart.", "سەبەتەی کڕین": "Shopping cart", "داخستنی سەبەتە": "Close cart", "کۆی نرخی کاڵاکان:": "Items subtotal:", "کرێی گەیاندن:": "Delivery fee:", "کۆی گشتی لەگەڵ گەیاندن:": "Total including delivery:",
            "کرێی گەیاندن بەپێی ناوچە جارێک بۆ هەموو ئۆردەرەکە حساب دەکرێت؛ بۆ کوردستان، ئەگەر کۆی کاڵاکان زیاتر لە 59,000 د.ع بێت، گەیاندن خۆڕاییە.": "Delivery is charged once per order based on region. For Kurdistan, delivery is free when the item subtotal is over 59,000 IQD.", "ناوی تەواو": "Full name", "ناوچەی گەیاندن": "Delivery region", "هەموو کوردستان — 4,000 د.ع بۆ هەر ئۆردەر": "All Kurdistan — 4,000 IQD per order", "کەرکوک و شارەکانی تری عێراق — 10,000 د.ع بۆ هەر ئۆردەر": "Kirkuk and other Iraqi cities — 10,000 IQD per order", "شار و ناونیشان": "City and address", "ژمارەی مۆبایل (نموونە: 07501234567)": "Phone number (e.g. 07501234567)", "خۆڕایی": "Free", "کۆی نرخی کاڵاکان": "Items subtotal", "کرێی گەیاندن بۆ هەموو ئۆردەرەکە": "Delivery fee for the whole order",
            "کۆی گشتی": "Total", "ناو": "Name", "ناونیشان": "Address", "مۆبایل": "Phone", "ناونیشان: ": "Address: ", "نرخ:": "Price:", "کۆدی کاڵا:": "Product code:", "ناوی کاڵا:": "Product name:", "پاسۆردی ئەدمین بنووسە...": "Enter admin password...", "ئیمەیڵ": "Email", "ئیمەیڵ یان پاسۆرد هەڵەیە، یان هەژمارەکە ڕێگەپێدراو نییە.": "Incorrect email or password, or this account is not authorized.", "چوونە ژوورەوە": "Sign in", "دەرچوون": "Sign out", "پاشەکەوتکردن و زیادکردنی کاڵا": "Save and add product", "بەشی ئەدمین — زیادکردنی کاڵا": "Admin panel — Add product", "ناوی کاڵا": "Product name", "بەش": "Category", "نرخ (د.ع)": "Price (IQD)", "قەبارە": "Size", "وردەکاری و وەسفی کاڵا": "Product details and description", "هەڵبژاردنی گەلەری / فایل": "Choose gallery / file", "پاککردنەوە": "Clear", "دەتوانیت کاڵاکان زیاد بکەیتە سەبەتەوە": "Add products to the cart", "بەردەستە": "Available", "فرۆشراوە": "Sold", "بیکە بە بەردەست": "Mark available", "سڕینەوە": "Delete", "هەموو مافەکان پارێزراون": "All rights reserved"
        },
        ar: {
            "جل و بەرگی بالەی هاوکار": "ملابس وأحذية هاوکار بالة",
            "جل و بەرگی بالەی هاوکار | جلوبەرگ و پێڵاو بە تاک": "ملابس وأحذية هاوکار بالة | قطع فريدة",
            "فرۆشتنی تاک • کوالیتی زۆر باش": "قطع فريدة • جودة ممتازة",
            "سەرەکی": "الرئيسية", "هەموو کاڵاکان": "جميع المنتجات", "پیاوان": "رجال", "ئافرەتان": "نساء", "ژنان": "نساء", "منداڵان": "أطفال",
            "پرسیار و گەیاندن": "الأسئلة والتوصيل", "دەربارە": "من نحن", "سەبەتە": "السلة", "سەبەتەی کڕین": "سلة التسوق", "مێنۆ": "القائمة", "ئەدمین": "المسؤول", "بەشی ئەدمین": "قسم الإدارة",
            "هەموو ڕۆژێک کۆلێکشنی نوێ": "تشكيلة جديدة كل يوم", "کوالیتی زۆر باش": "جودة ممتازة", "کوالیتی زۆر باش بە تاک": "جودة ممتازة بالقطعة",
            "هەڵبژێردراوترین براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە نرخێکی گونجاو. لە هەر مۆدێلێک تەنها دانەیەک بەردەستە و دووبارە نابێتەوە.": "أفضل الماركات العالمية والتصاميم النادرة بأسعار مناسبة. تتوفر قطعة واحدة فقط من كل تصميم ولا تتكرر.",
            "گەڕان بەناو کاڵاکان": "تسوّق المنتجات", "بۆچی ئێمە هەڵدەبژێریت؟": "لماذا تختارنا؟", "هەموو پارچەکان بە وردی پشکنینیان بۆ کراوە و خاوێن کراونەتەوە.": "يتم فحص كل قطعة وتنظيفها بعناية.",
            "کاڵا بەردەستەکان": "المنتجات المتاحة", "کلیک لەسەر هەر کاڵایەک بکە بۆ بینینی وێنەی زیاتر و وردەکارییەکان.": "اضغط على أي منتج لمشاهدة المزيد من الصور والتفاصيل.", "بەشەکان": "الأقسام", "هەمووی": "الكل",
            "چاکەت و پالتۆ": "سترات ومعاطف", "تیشێرت و هودی": "قمصان وبلوزات بقلنسوة", "پانتۆڵ": "سراويل", "پێڵاو": "أحذية", "هودی": "بلوزة بقلنسوة", "کراس و تیشێرت": "قمصان وقمصان قصيرة", "پاڵتۆ و ژاکەت": "معاطف وسترات", "عەزی و ستایل": "فساتين وأزياء", "قاتی فەرمی": "بدلات رسمية", "تراکسووت و وەرزشی": "ملابس رياضية", "شۆرت": "سراويل قصيرة", "ئێکسسوارات و جانتا": "إكسسوارات وحقائب",
            "خشتەی قەبارەکان": "جدول المقاسات", "خشتەی قەبارەکان (Size Guide)": "جدول المقاسات", "جیاکردنەوە:": "تصفية:", "گەڕان": "بحث", "گەڕان بە کۆد، ناوی کاڵا یان قەبارە (1000000, L, 42)...": "ابحث برمز المنتج أو اسمه أو مقاسه (1000000, L, 42)...", "سڕینەوەی گەڕان": "مسح البحث",
            "هیچ کاڵایەک نەدۆزرایەوە": "لم يتم العثور على منتجات", "تکایە ناو یان قەبارەیەکی تر بنووسە، یان فلتەرێکی تر هەڵبژێرە.": "يرجى إدخال اسم أو مقاس آخر، أو اختيار تصفية أخرى.",
            "تایبەتمەندییەکانی جل و بەرگی بالەی هاوکار": "مميزات هاوکار بالة", "هەڵبژێردراوترین براندە جیهانییەکان بە شێوەی تاک و نرخێکی گونجاو.": "أفضل الماركات العالمية بالقطعة وبأسعار مناسبة.", "تەنها دانەیەک لە هەر مۆدێلێک": "قطعة واحدة فقط من كل تصميم", "مۆدێلی نایاب و تایبەت کە دووبارە نابنەوە، ستایلێکی جیاوازت پێدەبەخشێت.": "تصاميم نادرة لا تتكرر وتمنحك أسلوباً مميزاً.",
            "گەیاندن بۆ هەموو شارەکان": "التوصيل إلى جميع المدن", "گەیاندنی خێرا بۆ هەموو شار و شارۆچکەکانی کوردستان و عێراق بە پارەدان لە کاتی وەرگرتن.": "توصيل سريع إلى مدن وبلدات كردستان والعراق مع الدفع عند الاستلام.",
            "پرسیارە باوەکان و زانیاری گەیاندن": "الأسئلة الشائعة ومعلومات التوصيل", "نرخی گەیاندن، کاتی گەیشتن بۆ شارەکان، و زانیاری گرنگ دەربارەی کڕین.": "رسوم التوصيل وموعد الوصول ومعلومات مهمة عن الشراء.", "نرخ و کاتی گەیاندن بۆ شارەکان": "رسوم التوصيل ومدته حسب المنطقة", "شار / ناوچە": "المدينة / المنطقة", "نرخی گەیاندن": "رسوم التوصيل", "کاتی گەیشتن": "موعد الوصول",
            "هەموو کوردستان (هەولێر، سلێمانی، دهۆک، هەڵەبجە و قەزا و ناحییەکان)": "كل كردستان (أربيل والسليمانية ودهوك وحلبجة والمناطق التابعة)", "کەرکوک و شارەکانی تری عێراق (بەغدا، موسڵ، بەسڕە...)": "كركوك ومدن العراق الأخرى (بغداد والموصل والبصرة...)", "1 تا 2 ڕۆژ": "من يوم إلى يومين", "2 تا 4 ڕۆژ": "من يومين إلى أربعة أيام",
            "چۆن داواکاری تۆمار بکەم؟": "كيف أقدّم طلباً؟", "دەتوانیت کاڵاکان زیاد بکەیتە سەبەتەوە و لە سەبەتەوە ناو و ناونیشانت بنێریت بۆ واتسئەپ، یان ڕاستەوخۆ کلیک لە دوگمەی واتسئەپی تەنیشت هەر کاڵایەک بکەیت.": "أضف المنتجات إلى السلة وأرسل اسمك وعنوانك عبر واتساب، أو اضغط زر واتساب بجانب المنتج.",
            "پارەدان چۆن دەبێت؟": "كيف يتم الدفع؟", "پارەدان بە شێوەی کاشە لە کاتی وەرگرتنی کاڵاکەدا لە بەردەم ماڵی خۆت (Cash on Delivery).": "الدفع نقداً عند استلام المنتج عند باب منزلك.", "ئایا دەتوانم کاڵا بگۆڕمەوە ئەگەر قەبارەکەم نەبوو؟": "هل يمكن استبدال المنتج إذا لم يكن المقاس مناسباً؟", "بەهۆی ئەوەی کاڵاکانی بالە تاک دانەن، تکایە پێش داواکردن سەیری": "لأن كل قطعة فريدة، يرجى مراجعة", "بکە؛ ئەگەر کێشەیەک هەبێت دەتوانیت لە ماوەی ٢٤ کاتژمێردا پەیوەندیمان پێوە بکەیت.": "قبل الطلب؛ وإذا واجهت مشكلة فتواصل معنا خلال ٢٤ ساعة.",
            "فرۆشتنی تاک بۆ جلوبەرگ و پێڵاوی بالە، براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە کوالیتی زۆر باش.": "ملابس وأحذية بالة فريدة من علامات عالمية وجودة ممتازة.", "زانیاری گەیاندن": "معلومات التوصيل", "گەیاندن بۆ هەموو شارەکانی کوردستان و عێراق بەردەستە.": "التوصيل متاح إلى جميع مدن كردستان والعراق.", "تۆڕە کۆمەڵایەتییەکان": "شبكات التواصل الاجتماعي", "هەموو مافەکان پارێزراون": "جميع الحقوق محفوظة",
            "تاک دانە": "قطعة فريدة", "وێنە": "صور", "قەبارە:": "المقاس:", "کۆد:": "الرمز:", "وردەکاری": "التفاصيل", "لە سەبەتەدایە": "في السلة", "لە سەبەتەدایە (تاک دانە)": "في السلة (قطعة فريدة)", "زیادکردن بۆ سەبەتە": "أضف إلى السلة", "داواکردن لەڕێگەی واتسئەپ": "اطلب عبر واتساب", "داواکردن لە واتسئەپ": "اطلب عبر واتساب", "واتسئەپ": "واتساب",
            "داخستن": "إغلاق", "پێشوو": "السابق", "دواتر": "التالي", "تاک - کوالیتی زۆر باش": "قطعة فريدة · جودة ممتازة", "وەسفی کاڵا:": "وصف المنتج:", "پشکنینی تەواوی بۆ کراوە و خاوێنە": "تم فحصها بالكامل وهي نظيفة", "گەیاندن بۆ هەموو شارەکان بەردەستە": "التوصيل متاح إلى جميع المدن", "قەبارەی جلوبەرگ": "مقاسات الملابس", "قەبارە": "المقاس", "سنگ": "الصدر", "کەمەر": "الخصر", "قەبارەی پێڵاو": "مقاسات الأحذية", "درێژی پێ (سم)": "طول القدم (سم)",
            "سەبەتەکەت بەتاڵە": "سلتك فارغة", "کاڵای دڵخوازت هەڵبژێرە و زیادی بکە بۆ سەبەتە.": "اختر المنتجات التي تعجبك وأضفها إلى السلة.", "داخستنی سەبەتە": "إغلاق السلة", "کۆی نرخی کاڵاکان:": "مجموع المنتجات:", "کرێی گەیاندن:": "رسوم التوصيل:", "کۆی گشتی لەگەڵ گەیاندن:": "الإجمالي مع التوصيل:",
            "کرێی گەیاندن بەپێی ناوچە جارێک بۆ هەموو ئۆردەرەکە حساب دەکرێت؛ بۆ کوردستان، ئەگەر کۆی کاڵاکان زیاتر لە 59,000 د.ع بێت، گەیاندن خۆڕاییە.": "تُحتسب رسوم التوصيل مرة واحدة للطلب حسب المنطقة. التوصيل مجاني في كردستان إذا تجاوز مجموع المنتجات 59,000 دينار عراقي.", "ناوی تەواو": "الاسم الكامل", "ناوچەی گەیاندن": "منطقة التوصيل", "هەموو کوردستان — 4,000 د.ع بۆ هەر ئۆردەر": "كل كردستان — 4,000 دينار عراقي للطلب", "کەرکوک و شارەکانی تری عێراق — 10,000 د.ع بۆ هەر ئۆردەر": "كركوك ومدن العراق الأخرى — 10,000 دينار عراقي للطلب", "شار و ناونیشان": "المدينة والعنوان", "ژمارەی مۆبایل (نموونە: 07501234567)": "رقم الهاتف (مثال: 07501234567)", "خۆڕایی": "مجاني", "کۆی نرخی کاڵاکان": "مجموع المنتجات", "کرێی گەیاندن بۆ هەموو ئۆردەرەکە": "رسوم التوصيل للطلب كاملاً",
            "کۆی گشتی": "الإجمالي", "ناو": "الاسم", "ناونیشان": "العنوان", "مۆبایل": "الهاتف", "نرخ:": "السعر:", "کۆدی کاڵا:": "رمز المنتج:", "ناوی کاڵا:": "اسم المنتج:", "پاسۆردی ئەدمین بنووسە...": "أدخل كلمة مرور المسؤول...", "ئیمەیڵ": "البريد الإلكتروني", "ئیمەیڵ یان پاسۆرد هەڵەیە، یان هەژمارەکە ڕێگەپێدراو نییە.": "البريد الإلكتروني أو كلمة المرور غير صحيحة، أو الحساب غير مصرح به.", "چوونە ژوورەوە": "تسجيل الدخول", "دەرچوون": "تسجيل الخروج", "پاشەکەوتکردن و زیادکردنی کاڵا": "حفظ المنتج وإضافته", "بەشی ئەدمین — زیادکردنی کاڵا": "قسم الإدارة — إضافة منتج", "ناوی کاڵا": "اسم المنتج", "بەش": "القسم", "نرخ (د.ع)": "السعر (دينار عراقي)", "وردەکاری و وەسفی کاڵا": "تفاصيل ووصف المنتج", "هەڵبژاردنی گەلەری / فایل": "اختيار المعرض / ملف", "پاککردنەوە": "مسح", "بەردەستە": "متاح", "فرۆشراوە": "مباع", "بیکە بە بەردەست": "جعله متاحاً", "سڕینەوە": "حذف", "هەموو مافەکان پارێزراون": "جميع الحقوق محفوظة"
        }
    };

    const originals = new WeakMap();
    const originalAttrs = new WeakMap();
    const supported = new Set(['ku', 'ar', 'en']);
    Object.assign(dictionaries.en, {
        "هەڵبژێردراوترین براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە نرخێکی گونجاو.": "Top global brands and rare, unique styles at a fair price.",
        "لە هەر مۆدێلێک": "For each style, ", "تەنها دانەیەک": "just one piece", "بەردەستە و دووبارە نابێتەوە.": " is available and will not be restocked.",
        "هەموو جلوبەرگ و پێڵاوەکان بە وردی پشکنینیان بۆ دەکرێت و خاوێن دەکرێنەوە پێش فرۆشتن.": "All clothing and shoes are carefully inspected and cleaned before sale.",
        "4,000 د.ع": "4,000 IQD", "10,000 د.ع": "10,000 IQD", "کوردی": "Kurdish", "زمان / Language": "Language",
        "سڵاو، دەمەوێت ئەم کاڵایە لە *جل و بەرگی بالەی هاوکار* داوا بکەم:": "Hello, I would like to order this item from *Hawkar Bales Clothing*:",
        "سڵاو، داواکارییەکی نوێ لە *جل و بەرگی بالەی هاوکار*:": "Hello, a new order from *Hawkar Bales Clothing*:",
        "🏷️ کۆدی کاڵا:": "🏷️ Product code:", "🛍️ ناوی کاڵا:": "🛍️ Product name:", "📏 قەبارە:": "📏 Size:", "💰 نرخ:": "💰 Price:",
        "👤 ناو:": "👤 Name:", "📍 ناونیشان:": "📍 Address:", "📞 مۆبایل:": "📞 Phone:", "🚚 ناوچەی گەیاندن:": "🚚 Delivery region:",
        "🛍️ کاڵاکان (تاک دانە، ژمارە: ": "🛍️ Items (one of a kind, count: ", "— قەبارە:": "— Size:",
        "🎉 گەیاندن بۆ کوردستان خۆڕاییە چونکە کۆی کاڵاکان زیاتر لە 59,000 د.عە.": "🎉 Delivery to Kurdistan is free because the item subtotal is over 59,000 IQD.",
        "بە سەرکەوتوویی چوویتە ژوورەوە": "Signed in successfully", "ئەم کاڵایە تاک دانەیە و پێشتر زیاد کراوە": "This one-of-a-kind item is already in your cart",
        "خەریکی ئامادەکردنی وێنەکانە...": "Preparing images...", "تکایە لانیکەم یەک وێنە لە گەلەری هەڵبژێرە یان بەستەر بنووسە": "Choose at least one gallery image or enter an image URL",
        "هەڵە لە پاشەکەوتکردن لە Firebase، دڵنیابە لە Rules": "Firebase save failed; please check the rules", "کاڵاکە سڕایەوە": "Product deleted",
        "JSONـی کاڵاکان کۆپی کرا": "Product JSON copied", "کۆپیکردن ئامادەیە": "Ready to copy", "هیچ کاڵایەک لە لیستدا نییە.": "There are no products in the list.",
        "نموونە: چاکەتی Nike": "e.g. Nike jacket", "ناوی جۆری نوێ بنووسە...": "Enter the new category name...", "جۆری تر (خۆت بینووسە)...": "Other (enter your own)..."
    });
    Object.assign(dictionaries.ar, {
        "هەڵبژێردراوترین براندە جیهانییەکان و مۆدێلی نایاب و تایبەت بە نرخێکی گونجاو.": "أفضل الماركات العالمية والتصاميم النادرة بأسعار مناسبة.",
        "لە هەر مۆدێلێک": "من كل تصميم ", "تەنها دانەیەک": "قطعة واحدة فقط", "بەردەستە و دووبارە نابێتەوە.": " متاحة ولا تتكرر.",
        "هەموو جلوبەرگ و پێڵاوەکان بە وردی پشکنینیان بۆ دەکرێت و خاوێن دەکرێنەوە پێش فرۆشتن.": "يتم فحص جميع الملابس والأحذية وتنظيفها بعناية قبل البيع.",
        "4,000 د.ع": "4,000 دينار عراقي", "10,000 د.ع": "10,000 دينار عراقي", "کوردی": "الكردية", "زمان / Language": "اللغة",
        "سڵاو، دەمەوێت ئەم کاڵایە لە *جل و بەرگی بالەی هاوکار* داوا بکەم:": "مرحباً، أود طلب هذا المنتج من *ملابس هاوکار بالة*:",
        "سڵاو، داواکارییەکی نوێ لە *جل و بەرگی بالەی هاوکار*:": "مرحباً، طلب جديد من *ملابس هاوکار بالة*:",
        "🏷️ کۆدی کاڵا:": "🏷️ رمز المنتج:", "🛍️ ناوی کاڵا:": "🛍️ اسم المنتج:", "📏 قەبارە:": "📏 المقاس:", "💰 نرخ:": "💰 السعر:",
        "👤 ناو:": "👤 الاسم:", "📍 ناونیشان:": "📍 العنوان:", "📞 مۆبایل:": "📞 الهاتف:", "🚚 ناوچەی گەیاندن:": "🚚 منطقة التوصيل:",
        "🛍️ کاڵاکان (تاک دانە، ژمارە: ": "🛍️ المنتجات (قطع فريدة، العدد: ", "— قەبارە:": "— المقاس:",
        "🎉 گەیاندن بۆ کوردستان خۆڕاییە چونکە کۆی کاڵاکان زیاتر لە 59,000 د.عە.": "🎉 التوصيل إلى كردستان مجاني لأن مجموع المنتجات يتجاوز 59,000 دينار عراقي.",
        "بە سەرکەوتوویی چوویتە ژوورەوە": "تم تسجيل الدخول بنجاح", "ئەم کاڵایە تاک دانەیە و پێشتر زیاد کراوە": "هذا المنتج الفريد موجود بالفعل في سلتك",
        "خەریکی ئامادەکردنی وێنەکانە...": "جارٍ تجهيز الصور...", "تکایە لانیکەم یەک وێنە لە گەلەری هەڵبژێرە یان بەستەر بنووسە": "يرجى اختيار صورة واحدة على الأقل أو إدخال رابط صورة",
        "هەڵە لە پاشەکەوتکردن لە Firebase، دڵنیابە لە Rules": "تعذر الحفظ في Firebase؛ يرجى التحقق من القواعد", "کاڵاکە سڕایەوە": "تم حذف المنتج",
        "JSONـی کاڵاکان کۆپی کرا": "تم نسخ بيانات المنتجات", "کۆپیکردن ئامادەیە": "جاهز للنسخ", "هیچ کاڵایەک لە لیستدا نییە.": "لا توجد منتجات في القائمة.",
        "نموونە: چاکەتی Nike": "مثال: سترة Nike", "ناوی جۆری نوێ بنووسە...": "أدخل اسم القسم الجديد...", "جۆری تر (خۆت بینووسە)...": "أخرى (اكتب بنفسك)..."
    });
    let pairs = Object.fromEntries(Object.entries(dictionaries).map(([lang, map]) => [lang, Object.entries(map).sort((a, b) => b[0].length - a[0].length)]));
    Object.assign(dictionaries.en, {
        "یان بەستەری وێنەکان بە کۆما بنووسە: https://.../img1.jpg, https://.../img2.jpg": "Or enter image URLs separated by commas: https://.../img1.jpg, https://.../img2.jpg",
        "وردەکاری کوالیتی، ڕەنگ، دۆخی کاڵا...": "Details about quality, color, and condition...", "جۆر (پیاوان / ژنان / منداڵان)": "Gender (men / women / kids)",
        "پیاوان (1000000...)": "Men (1000000...)", "ژنان / ئافرەتان (2000000...)": "Women (2000000...)", "منداڵان (3000000...)": "Kids (3000000...)",
        "چاکەت و ژاکەت": "Jackets & coats", "کراس و تیشێرت": "Shirts & T-shirts", "پاڵتۆ و ژاکەت": "Coats & jackets", "ئێکسسوارات و جانتا": "Accessories & bags",
        "کۆدی ئۆتۆماتیکی": "Automatic code", "وێنەکانی کاڵا (لە مۆبایل، کۆمپیتەر یان بەستەر)": "Product images (from phone, computer, or URL)",
        "وێنەکان قەبارەیان ڕێک دەخرێت و لە Firebase Storage (یان CDN) پاشەکەوت دەکرێن، و لە Firestore تەنها بەستەرەکەیان دەپارێزرێت.": "Images are resized and stored in Firebase Storage (or a CDN); Firestore stores only their URLs.",
        "ئەم بەشە تەنها بۆ بەڕێوەبەر (ئەدمین)ـە. بە ئیمەیڵ و پاسۆردی Firebase Authentication بچۆ ژوورەوە.": "This area is for administrators only. Sign in with your Firebase Authentication email and password.",
        "هەموو کاڵاکان (دەتوانیت هەر کاڵایەک بسڕیتەوە):": "All products (you can delete any product):"
    });
    Object.assign(dictionaries.ar, {
        "یان بەستەری وێنەکان بە کۆما بنووسە: https://.../img1.jpg, https://.../img2.jpg": "أو أدخل روابط الصور مفصولة بفواصل: https://.../img1.jpg, https://.../img2.jpg",
        "وردەکاری کوالیتی، ڕەنگ، دۆخی کاڵا...": "تفاصيل الجودة واللون وحالة المنتج...", "جۆر (پیاوان / ژنان / منداڵان)": "الفئة (رجال / نساء / أطفال)",
        "پیاوان (1000000...)": "رجال (1000000...)", "ژنان / ئافرەتان (2000000...)": "نساء (2000000...)", "منداڵان (3000000...)": "أطفال (3000000...)",
        "چاکەت و ژاکەت": "سترات ومعاطف", "کراس و تیشێرت": "قمصان وقمصان قصيرة", "پاڵتۆ و ژاکەت": "معاطف وسترات", "ئێکسسوارات و جانتا": "إكسسوارات وحقائب",
        "کۆدی ئۆتۆماتیکی": "الرمز التلقائي", "وێنەکانی کاڵا (لە مۆبایل، کۆمپیتەر یان بەستەر)": "صور المنتج (من الهاتف أو الكمبيوتر أو رابط)",
        "وێنەکان قەبارەیان ڕێک دەخرێت و لە Firebase Storage (یان CDN) پاشەکەوت دەکرێن، و لە Firestore تەنها بەستەرەکەیان دەپارێزرێت.": "يتم ضبط حجم الصور وحفظها في Firebase Storage (أو CDN)، ويُحفظ الرابط فقط في Firestore.",
        "ئەم بەشە تەنها بۆ بەڕێوەبەر (ئەدمین)ـە. بە ئیمەیڵ و پاسۆردی Firebase Authentication بچۆ ژوورەوە.": "هذا القسم مخصص للمسؤولين فقط. سجّل الدخول ببريد وكلمة مرور Firebase Authentication.",
        "هەموو کاڵاکان (دەتوانیت هەر کاڵایەک بسڕیتەوە):": "جميع المنتجات (يمكنك حذف أي منتج):"
    });
    Object.assign(dictionaries.en, { "زیادکرا بۆ سەبەتە": "added to cart", "کاڵاکان": "Items", "ژمارە": "count" });
    Object.assign(dictionaries.ar, { "زیادکرا بۆ سەبەتە": "أُضيف إلى السلة", "کاڵاکان": "المنتجات", "ژمارە": "العدد" });
    Object.assign(dictionaries.en, {"گەیاندنی خۆڕایی لە کوردستان بۆ کڕینی سەرووی 59,000 د.ع": "Free delivery in Kurdistan on orders over 59,000 IQD", "کاڵاکان بار دەکرێن...": "Loading products...", "کاڵاکان بار نەبوون، تکایە پەڕەکە نوێ بکەرەوە.": "Products could not be loaded. Please refresh the page.", "چاوەڕێ بکە تا کاڵاکان بار دەبن": "Please wait until products have loaded", "کۆپیکردنی JSON": "Copy JSON"});
    Object.assign(dictionaries.ar, {"گەیاندنی خۆڕایی لە کوردستان بۆ کڕینی سەرووی 59,000 د.ع": "توصيل مجاني داخل كوردستان للطلبات التي تزيد على 59,000 د.ع", "کاڵاکان بار دەکرێن...": "جارٍ تحميل المنتجات...", "کاڵاکان بار نەبوون، تکایە پەڕەکە نوێ بکەرەوە.": "تعذر تحميل المنتجات، يرجى تحديث الصفحة.", "چاوەڕێ بکە تا کاڵاکان بار دەبن": "انتظر حتى يتم تحميل المنتجات", "کۆپیکردنی JSON": "نسخ JSON"});
    pairs = Object.fromEntries(Object.entries(dictionaries).map(([lang, map]) => [lang, Object.entries(map).sort((a, b) => b[0].length - a[0].length)]));

    function translateText(value, lang) {
        if (!value || lang === 'ku' || !dictionaries[lang]) return value;
        const leading = (value.match(/^\s*/) || [''])[0];
        const trailing = (value.match(/\s*$/) || [''])[0];
        const core = value.slice(leading.length, value.length - trailing.length || undefined);
        const dict = dictionaries[lang];
        if (Object.prototype.hasOwnProperty.call(dict, core)) return leading + dict[core] + trailing;
        let result = core;
        for (const [source, target] of pairs[lang]) {
            if (source.length > 1 && result.includes(source)) result = result.split(source).join(target);
        }
        return leading + result + trailing;
    }

    function translateTextNode(node) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        const parent = node.parentElement;
        if (parent && (parent.closest('script,style,textarea,code,[data-i18n-preserve="true"]') || parent.closest('.product-card h3,#modal-title,#modal-description,#cart-items-container h4,#admin-custom-products-list .font-bold.text-charcoal'))) return;
        const base = originals.get(node);
        const output = translateText(base, window.currentLanguage || 'ku');
        if (node.nodeValue !== output) node.nodeValue = output;
    }

    function translateAttributes(element) {
        const attrs = ['placeholder', 'title', 'aria-label', 'alt'];
        let bases = originalAttrs.get(element);
        if (!bases) { bases = {}; originalAttrs.set(element, bases); }
        for (const attr of attrs) {
            if (!element.hasAttribute(attr)) continue;
            if ((attr === 'alt' && element.closest('.product-card,#cart-items-container,#modal-main-image,#modal-thumbnails,#admin-image-previews,#admin-custom-products-list')) || (attr === 'aria-label' && element.closest('.product-card'))) continue;
            if (!(attr in bases)) bases[attr] = element.getAttribute(attr);
            const output = translateText(bases[attr], window.currentLanguage || 'ku');
            if (element.getAttribute(attr) !== output) element.setAttribute(attr, output);
        }
    }

    function translateTree(root) {
        if (!root) return;
        if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return; }
        if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
        if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) translateTextNode(node);
        if (root.querySelectorAll) root.querySelectorAll('*').forEach(translateAttributes);
    }

    window.translateUIString = translateText;
    window.setSiteLanguage = function (lang) {
        if (!supported.has(lang)) lang = 'ku';
        window.currentLanguage = lang;
        document.documentElement.lang = lang === 'ku' ? 'ckb' : lang;
        document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
        const selector = document.getElementById('language-select');
        if (selector && selector.value !== lang) selector.value = lang;
        try { localStorage.setItem('hawkar_site_language', lang); } catch (_) {}
        translateTree(document.body);
        document.title = translateText('جل و بەرگی بالەی هاوکار | جلوبەرگ و پێڵاو بە تاک', lang);
        if (typeof window.refreshLocalizedUI === 'function') window.refreshLocalizedUI();
    };

    let initialLanguage = 'ku';
    try {
        const saved = localStorage.getItem('hawkar_site_language');
        if (supported.has(saved)) initialLanguage = saved;
    } catch (_) {}
    window.currentLanguage = initialLanguage;
    document.documentElement.lang = initialLanguage === 'ku' ? 'ckb' : initialLanguage;
    document.documentElement.dir = initialLanguage === 'en' ? 'ltr' : 'rtl';
    const initialSelector = document.getElementById('language-select');
    if (initialSelector) initialSelector.value = initialLanguage;

    if (document.body) {
        translateTree(document.body);
        document.title = translateText('جل و بەرگی بالەی هاوکار | جلوبەرگ و پێڵاو بە تاک', initialLanguage);
        const observer = new MutationObserver(records => {
            for (const record of records) for (const added of record.addedNodes) translateTree(added);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
})();
