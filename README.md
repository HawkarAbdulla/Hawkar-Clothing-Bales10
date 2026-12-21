# جل و بەرگی بالەی هاوکار (v18)

پڕۆژەی فرۆشگای ئۆنلاین بۆ جلوبەرگ و پێڵاوی بالە بە تاک.

## نوێکارییەکانی v18
- **ئاسایشی ئەدمین (Firebase Authentication):** چوونە ژوورەوەی ئەدمین بە ئیمەیڵ و پاسۆرد لە ڕێگەی Firebase Auth (بێ دانانی پاسۆرد لە کۆددا).
- **پاشەکەوتکردنی وێنە لە Firebase Storage:** وێنەکانی ئەدمین لە Storage بەرز دەکرێنەوە و لە Firestore تەنها URLـەکەیان دەپارێزرێت.
- **بەڕێوەبردنی کۆگا (تاک دانە):** دوگمەی **فرۆشراوە / بەردەستە** بۆ شاردنەوەی خێرای کاڵای فرۆشراو لە فرۆشگا و سەبەتە.
- **SEO و دۆمەین:** زیادکردنی OpenGraph و description بۆ هاوبەشکردن لە سۆشیاڵ میدیا.

### Firestore Rules پێشنیارکراو (دوای چالاککردنی Auth)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## v19 — پێویستە ئەمانە بکەیت
1. `firestore.rules` و `storage.rules` لە Firebase Console دابنێ و `YOUR-ADMIN-EMAIL` بگۆڕە بە ئیمەیڵی خۆت.
2. Authentication ← Settings ← User actions: دروستکردنی هەژماری نوێ (sign-up) ڕابگرە.
3. بەشی ئەدمین ئێستا شاراوەیە: بچۆ بۆ `...github.io/Hawkar-Clothing-Bales1/#admin`.
4. `logo.png` بخەرە ناو هەمان بوخچە.
