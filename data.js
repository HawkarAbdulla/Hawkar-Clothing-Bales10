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

// کاڵاکان تەنها لە Firestore ـەوە دێن
const products = [];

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
