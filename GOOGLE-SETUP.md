# دليل ربط أكواد جوجل وإطلاق الموقع (Google Ads + SEO + Analytics)

تم بناء الموقع ليكون جاهزاً فوراً لـ **إعلانات جوجل (Google Ads)** و**تحسين محركات البحث (SEO)** بأعلى سرعة تحميل (Core Web Vitals). اتبع الخطوات البسيطة التالية عند رفع الموقع على الاستضافة:

---

## 1. ربط أكواد التتبع والتحويلات (ملف واحد فقط)
افتح الملف: [`assets/js/tracking.js`](assets/js/tracking.js)
ستجد في أعلى الملف الكائن `window.KW_SITE_CONFIG`. ضع معرفاتك الحقيقية فقط بين علامات التنصيص:

```js
window.KW_SITE_CONFIG = {
  brandName: 'البرق الذهبي - فني كهربائي الكويت',
  phoneDisplay: '60000000',
  phoneIntl: '+96560000000',
  whatsappNumber: '96560000000',

  gtmId: 'GTM-XXXXXXX',          // ضع معرف Google Tag Manager إن وجد
  ga4Id: 'G-XXXXXXXXXX',         // ضع معرف Google Analytics 4
  googleAdsId: 'AW-1234567890',  // ضع معرف حساب Google Ads

  adsLabels: {
    phoneCall: 'LABEL_CALL',       // رمز تحويل نقر رقم الهاتف 60000000
    whatsappClick: 'LABEL_WA',     // رمز تحويل نقر الواتساب
    leadForm: 'LABEL_FORM'         // رمز تحويل إرسال نموذج الطلب السريع
  }
};
```

### ما الذي يتتبعه الموقع تلقائياً؟
- **مكالمات الهاتف (`phone_call_click`)**: كل ضغطة على أي زر اتصال برقم `60000000` في الموقع أو شريط الجوال السفلي.
- **نقرات الواتساب (`whatsapp_click`)**: كل ضغطة على أزرار الواتساب أو اختيار منطقة من مناطق الكويت.
- **نموذج طلب الفني (`lead_form_submit` / `generate_lead`)**: إرسال الطلب السريع من الواجهة الرئيسية.
- **حفظ بيانات الحملة (`gclid` و `utm_*`)**: يحتفظ الموقع بـ `gclid` الخاص بإعلانات جوجل طوال تصفح الزائر لربط التحويلات بدقة.

> لاختبار الأحداث قبل الإطلاق، اجعل `debugTracking: true` في `tracking.js` وافتح Developer Tools (Console) أثناء النقر على الأزرار.

---

## 2. ربط Google Search Console (أرشفة جوجل)
1. افتح ملف `index.html`.
2. ابحث عن السطر:
   ```html
   <meta name="google-site-verification" content="PUT_YOUR_SEARCH_CONSOLE_VERIFICATION_CODE">
   ```
3. استبدل `PUT_YOUR_SEARCH_CONSOLE_VERIFICATION_CODE` بكود التحقق الذي يعطيك إياه Google Search Console.
4. بعد رفع الموقع على الدومين، أرسل رابط خريطة الموقع في Search Console:
   `https://YOUR-DOMAIN.com/sitemap.xml`

---

## 3. تحديث اسم النطاق (Domain) قبل النشر
حالياً يستخدم الموقع النطاق التجريبي `https://kw-electrician.com` في وسوم Canonical و Open Graph و Schema.org و `sitemap.xml` و `robots.txt`.
قبل الرفع على نطاقك الفعلي، اعمل **استبدال شامل (Find & Replace)** في مجلد المشروع من:
`https://kw-electrician.com`
إلى نطاقك الحقيقي (مثال: `https://yourdomain.com`).

---

## 4. نصائح مهمة لنجاح حملات Google Ads في الكويت
1. **إضافات المكالمات (Call Extensions)**: أضف رقم `60000000` في إضافات المكالمات والموقع (Location Assets) داخل Google Ads.
2. **روابط أقسام الموقع (Sitelink Extensions)**: يمكنك ربط الروابط الإضافية في إعلانك مباشرة بـ:
   - `https://YOUR-DOMAIN.com/services.html` (الخدمات الكهربائية)
   - `https://YOUR-DOMAIN.com/areas.html` (مناطق الكويت)
   - `https://YOUR-DOMAIN.com/#diagnostic` (تشخيص الأعطال الفوري)
3. **سياسة الخصوصية**: صفحة `privacy.html` مرفقة وجاهزة لتوافق متطلبات إعلانات جوجل للنماذج والتحليلات.
