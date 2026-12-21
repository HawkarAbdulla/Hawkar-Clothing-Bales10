// ژمارەی واتسئەپی فرۆشگا (بە بێ + یان بۆشایی)
const businessPhone = "9647701326492";

// ناوی بەشەکان بە کوردی
const categoryLabels = {
    jacket: 'چاکەت و پالتۆ',
    tops: 'تیشێرت و هودی',
    pants: 'پانتۆڵ',
    shoes: 'پێڵاو',
    hoodie: 'هودی',
    shirt: 'کراس و تیشێرت',
    coat: 'پاڵتۆ و ژاکەت',
    dress: 'عەزی و ستایل',
    suit: 'قاتی فەرمی',
    tracksuit: 'تراکسووت و وەرزشی',
    shorts: 'شۆرت',
    accessories: 'ئێکسسوارات و جانتا'
};

const genderLabels = {
    men: 'پیاوان',
    women: 'ئافرەتان',
    kids: 'منداڵان'
};

// لیستی کاڵاکان (٨ کاڵا، هەر یەکێک ٣ وێنە)
const products = [
    {
        id: 1000000,
        code: "1000000",
        name: "پێڵاوی Nike Air Force 1",
        category: "shoes",
        gender: "men",
        price: 35000,
        size: "42",
        description: "پێڵاوی ئەسڵی براندە جیهانییەکان، زۆر خاوێن و کەم بەکارهاتوو. بنەکەی بە تەواوی تەندروستە و گونجاوە بۆ ستایلی ڕۆژانە.",
        images: [
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2000000,
        code: "2000000",
        name: "چاکەتی جینزی مۆدێلی نایاب",
        category: "jacket",
        gender: "women",
        price: 30000,
        size: "L",
        description: "چاکەتی جینزی بەرگەگر و شیک، مۆدێلی نایاب و تایبەت بۆ هەموو وەرزەکان. بە تەواوی پشکنینی بۆ کراوە.",
        images: [
            "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 1000001,
        code: "1000001",
        name: "هودی ئۆڤەرسایز کوالیتی بەرز",
        category: "tops",
        gender: "men",
        price: 22000,
        size: "XL",
        description: "هودی قوماش ئەستوور و نەرم، ستایلێکی ئاسوودە و مۆدێرن. هیچ عەیب و خاڵێکی تێدا نییە.",
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 1000002,
        code: "1000002",
        name: "پانتۆڵی جینز Levi's 501",
        category: "pants",
        gender: "men",
        price: 25000,
        size: "W32 L32",
        description: "پانتۆڵی جینزی ئەسڵی لە براندە جیهانییەکان، ستایلێکی کلاسیکی و مۆدێلی نایاب و تایبەت.",
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2000001,
        code: "2000001",
        name: "پاڵتۆی سۆفی کلاسیکی",
        category: "jacket",
        gender: "women",
        price: 48000,
        size: "M",
        description: "پاڵتۆی گەرم و شیک، قوماشی سۆفی نەرم و کوالیتی زۆر باش. زۆر گونجاوە بۆ وەرزی سەرما.",
        images: [
            "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 3000000,
        code: "3000000",
        name: "پێڵاوی Adidas وەرزشی",
        category: "shoes",
        gender: "kids",
        price: 38000,
        size: "34",
        description: "پێڵاوی براندە جیهانییەکان، زۆر ئاسوودە و سووکە بۆ پیاسە و بەکارهێنانی ڕۆژانە.",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 3000001,
        code: "3000001",
        name: "تیشێرتی لۆکەی براند",
        category: "tops",
        gender: "kids",
        price: 16000,
        size: "8-9 ساڵ",
        description: "تیشێرتی لۆکەی ساف و کوالیتی زۆر باش، ستایلێکی پاک و سەرنجڕاکێش بۆ ڕۆژانی گەرم.",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2000002,
        code: "2000002",
        name: "پانتۆڵی چینۆی شیک",
        category: "pants",
        gender: "women",
        price: 24000,
        size: "W30 L30",
        description: "پانتۆڵی چینۆی نەرم و گونجاو بۆ کار و گەشت، بە کوالیتی زۆر باش و تاک دانە.",
        images: [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
        ]
    }
];

// سیستەمی کۆدی کاڵا (١ بۆ پیاوان، ٢ بۆ ژنان، ٣ بۆ منداڵان)
const codePrefixes = {
    men: 1000000,
    women: 2000000,
    kids: 3000000
};

function generateNextProductCode(gender) {
    const prefix = codePrefixes[gender] || 1000000;
    const sameGenderCodes = products
        .filter(p => p.gender === gender)
        .map(p => Number(p.code || p.id))
        .filter(n => !Number.isNaN(n));
    if (sameGenderCodes.length === 0) return String(prefix);
    return String(Math.max(...sameGenderCodes) + 1);
}
