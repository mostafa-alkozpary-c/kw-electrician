/**
 * نظام تتبع التحويلات وأكواد جوجل (Google Ads + GTM + GA4)
 * ---------------------------------------------------------
 * ضع معرفاتك الحقيقية في الكائن KW_SITE_CONFIG أدناه فقط،
 * وسيقوم الموقع تلقائياً بتحميل الأكواد وتتبع مكالمات الهاتف، نقرات الواتساب، وإرسال النماذج.
 */

window.KW_SITE_CONFIG = {
  brandName: 'البرق الذهبي - فني كهربائي الكويت',
  phoneDisplay: '60000000',
  phoneIntl: '+96560000000',
  whatsappNumber: '96560000000',

  // 1. معرف Google Tag Manager (اختياري - مثال: 'GTM-XXXXXXX')
  gtmId: '',

  // 2. معرف Google Analytics 4 (اختياري - مثال: 'G-XXXXXXXXXX')
  ga4Id: '',

  // 3. معرف Google Ads (مثال: 'AW-1234567890')
  googleAdsId: '',

  // 4. رموز التحويل (Conversion Labels) من حساب Google Ads
  adsLabels: {
    phoneCall: '',      // تحويل نقر رقم الهاتف 60000000
    whatsappClick: '',  // تحويل نقر زر الواتساب
    leadForm: ''        // تحويل إرسال نموذج طلب الفني
  },

  // قيمة افتراضية للتحويل بالدينار الكويتي (لتحسين عروض الأسعار الذكية Smart Bidding)
  conversionValues: {
    phoneCall: 5.0,
    whatsappClick: 4.0,
    leadForm: 6.0,
    currency: 'KWD'
  },

  // اجعلها true لاختبار الأحداث في Console المتصفح بدون معرفات حية
  debugTracking: false
};

(function initGoogleTracking() {
  const cfg = window.KW_SITE_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  // التقاط وحفظ معاملات الحملات الإعلانية (GCLID / UTM) طوال الجلسة
  try {
    const params = new URLSearchParams(window.location.search);
    const trackingKeys = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    const captured = {};
    let hasNew = false;

    trackingKeys.forEach((key) => {
      const val = params.get(key);
      if (val) {
        captured[key] = val;
        hasNew = true;
      }
    });

    if (hasNew) {
      sessionStorage.setItem('kw_ads_attribution', JSON.stringify(captured));
    }
  } catch (_) {
    // تجاهل أخطاء التخزين في وضع التصفح الخاص الصارم
  }

  function getAttribution() {
    try {
      const raw = sessionStorage.getItem('kw_ads_attribution');
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function isValidId(id, prefix) {
    return typeof id === 'string' && id.trim().startsWith(prefix) && !id.includes('XXXX');
  }

  // تحميل Google Tag Manager إذا تم إدخال gtmId
  if (isValidId(cfg.gtmId, 'GTM-')) {
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      const f = d.getElementsByTagName(s)[0];
      const j = d.createElement(s);
      const dl = l !== 'dataLayer' ? '&l=' + l : '';
      j.async = true;
      j.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(i) + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', cfg.gtmId.trim());
  }

  // تحميل gtag.js لـ GA4 أو Google Ads
  const hasGa4 = isValidId(cfg.ga4Id, 'G-');
  const hasAds = isValidId(cfg.googleAdsId, 'AW-');
  const primaryGtagId = hasGa4 ? cfg.ga4Id.trim() : (hasAds ? cfg.googleAdsId.trim() : '');

  if (primaryGtagId) {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(primaryGtagId);
    document.head.appendChild(gtagScript);

    window.gtag('js', new Date());

    if (hasGa4) {
      window.gtag('config', cfg.ga4Id.trim(), {
        anonymize_ip: true,
        send_page_view: true
      });
    }

    if (hasAds) {
      window.gtag('config', cfg.googleAdsId.trim(), {
        allow_enhanced_conversions: true
      });
    }
  }

  // دالة إرسال حدث التحويل الموحد
  window.kwTrackConversion = function kwTrackConversion(type, meta) {
    const attribution = getAttribution();
    const details = Object.assign({
      page_path: window.location.pathname,
      page_title: document.title,
      phone: cfg.phoneDisplay
    }, attribution, meta || {});

    const eventMap = {
      phoneCall: {
        dlEvent: 'phone_call_click',
        gaEvent: 'contact',
        label: cfg.adsLabels && cfg.adsLabels.phoneCall,
        value: (cfg.conversionValues && cfg.conversionValues.phoneCall) || 5.0
      },
      whatsappClick: {
        dlEvent: 'whatsapp_click',
        gaEvent: 'contact',
        label: cfg.adsLabels && cfg.adsLabels.whatsappClick,
        value: (cfg.conversionValues && cfg.conversionValues.whatsappClick) || 4.0
      },
      leadForm: {
        dlEvent: 'lead_form_submit',
        gaEvent: 'generate_lead',
        label: cfg.adsLabels && cfg.adsLabels.leadForm,
        value: (cfg.conversionValues && cfg.conversionValues.leadForm) || 6.0
      }
    };

    const target = eventMap[type];
    if (!target) return;

    // 1. دفع الحدث إلى GTM dataLayer
    window.dataLayer.push(Object.assign({
      event: target.dlEvent,
      conversion_type: type,
      value: target.value,
      currency: (cfg.conversionValues && cfg.conversionValues.currency) || 'KWD'
    }, details));

    // 2. إرسال حدث GA4
    if (hasGa4) {
      window.gtag('event', target.gaEvent, Object.assign({
        method: type,
        value: target.value,
        currency: (cfg.conversionValues && cfg.conversionValues.currency) || 'KWD'
      }, details));
    }

    // 3. إرسال تحويل Google Ads إذا توفر المعرف والـ Label
    if (hasAds && target.label && !target.label.includes('XXXX')) {
      window.gtag('event', 'conversion', {
        send_to: cfg.googleAdsId.trim() + '/' + target.label.trim(),
        value: target.value,
        currency: (cfg.conversionValues && cfg.conversionValues.currency) || 'KWD'
      });
    }

    if (cfg.debugTracking) {
      console.info('[KW Tracking]', target.dlEvent, details);
    }
  };

  // ربط تتبع النقرات تلقائياً بروابط الهاتف والواتساب في الصفحة
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const placement = link.getAttribute('data-placement') || 'general';

    if (href.startsWith('tel:')) {
      window.kwTrackConversion('phoneCall', { placement: placement });
    } else if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
      window.kwTrackConversion('whatsappClick', { placement: placement });
    }
  });
})();
