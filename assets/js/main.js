/**
 * التفاعلات الرئيسية لموقع فني كهربائي الكويت
 * - تشخيص ذكي تفاعلي وإرسال فوري للواتساب
 * - تبويبات محافظات ومناطق الكويت + البحث عن المنطقة
 * - نموذج الطلب السريع مع تتبع تحويلات Google Ads / GA4
 * - الأسئلة الشائعة + قائمة الجوال
 */

(function () {
  const PHONE = (window.KW_SITE_CONFIG && window.KW_SITE_CONFIG.phoneDisplay) || '60000000';
  const WA_NUM = (window.KW_SITE_CONFIG && window.KW_SITE_CONFIG.whatsappNumber) || '96560000000';

  // بيانات محافظات الكويت الست والمناطق التابعة لها (للتصفح والبحث)
  const KUWAIT_GOVERNORATES = {
    capital: {
      name: 'محافظة العاصمة',
      eta: '20 - 30 دقيقة',
      note: 'فنيون متمركزون بالقرب من الدائري الثاني والثالث والشويخ لخدمة جميع مناطق العاصمة على مدار الساعة.',
      areas: [
        'مدينة الكويت', 'الدسمة', 'الدعية', 'القادسية', 'المنصورية', 'الفيحاء',
        'النزهة', 'كيفان', 'الشامية', 'الروضة', 'العديلية', 'الخالدية',
        'السرة', 'قرطبة', 'اليرموك', 'الشويخ السكنية', 'غرناطة', 'الصليبيخات',
        'الدوحة', 'النهضة', 'جابر الأحمد', 'بنيد القار', 'شرق', 'دسمان'
      ]
    },
    hawalli: {
      name: 'محافظة حولي',
      eta: '15 - 25 دقيقة',
      note: 'استجابة فورية للشقق والفلل والمجمعات التجارية في السالمية وحولي والجابرية ومشرف.',
      areas: [
        'حولي', 'السالمية', 'الجابرية', 'سلوى', 'الرميثية', 'بيان',
        'مشرف', 'مبارك العبدالله', 'الشعب', 'ميدان حولي', 'الزهراء',
        'حطين', 'الصديق', 'السلام', 'الشهداء', 'البدع'
      ]
    },
    farwaniya: {
      name: 'محافظة الفروانية',
      eta: '20 - 30 دقيقة',
      note: 'فرق طوارئ قريبة من الدائري السادس ومطار الكويت لخدمة الفروانية وخيطان وعبدالله المبارك.',
      areas: [
        'الفروانية', 'خيطان', 'العارضية', 'الفردوس', 'صباح الناصر', 'إشبيلية',
        'الرحاب', 'الرابية', 'الرقعي', 'الأندلس', 'جليب الشيوخ', 'الضجيج',
        'عبدالله المبارك', 'غرب عبدالله المبارك', 'جنوب عبدالله المبارك', 'العمرية'
      ]
    },
    ahmadi: {
      name: 'محافظة الأحمدي',
      eta: '25 - 35 دقيقة',
      note: 'تغطية شاملة من العقيلة والفحيحيل حتى صباح الأحمد والخيران والشاليهات.',
      areas: [
        'الفحيحيل', 'المنقف', 'المهبولة', 'الفنطاس', 'أبو حليفة', 'العقيلة',
        'هدية', 'الرقة', 'الصباحية', 'الظهر', 'جابر العلي', 'فهد الأحمد',
        'الأحمدي', 'صباح الأحمد', 'الخيران', 'الوفرة', 'علي صباح السالم', 'ميناء عبدالله'
      ]
    },
    mubarak: {
      name: 'محافظة مبارك الكبير',
      eta: '20 - 30 دقيقة',
      note: 'فني كهربائي متخصص للفلل الجديدة والمنازل الذكية في صباح السالم والمسيلة وأبو فطيرة.',
      areas: [
        'صباح السالم', 'العدان', 'القصور', 'القرين', 'مبارك الكبير',
        'المسيلة', 'أبو فطيرة', 'الفنيطيس', 'المسايل', 'صبحان', 'غرب أبو فطيرة'
      ]
    },
    jahra: {
      name: 'محافظة الجهراء',
      eta: '25 - 40 دقيقة',
      note: 'خدمة متكاملة لأهالي الجهراء وسعد العبدالله ومدينة المطلاع الجديدة والقسائم.',
      areas: [
        'الجهراء', 'سعد العبدالله', 'المطلاع', 'القصر', 'النسيم', 'العيون',
        'الواحة', 'تيماء', 'النعيم', 'أمغرة', 'كبد', 'العبدلي', 'الصبية'
      ]
    }
  };

  // بيانات التشخيص السريع التفاعلي
  const DIAGNOSTIC_DATA = {
    short: {
      title: 'كشف التماس (شورت) وانقطاع مفاجئ',
      advice: 'افصل الأجهزة عالية الاستهلاك (السخانات/المكيفات) مؤقتاً ولا تحاول تثبيت القاطع بالقوة. سنفحص الخطوط بأجهزة الكشف الحراري والرقمي لعزل العطل فوراً.',
      eta: '20 - 30 دقيقة',
      warranty: 'فحص فوري + ضمان على الإصلاح'
    },
    panel: {
      title: 'تبديل الطبلون والقواطع الرئيسية',
      advice: 'نستبدل القواطع التالفة بأخرى أصلية (Schneider / ABB / Legrand) مع إعادة توزيع الأحمال على الفازات الثلاثة لمنع السخونة والتريب المتكرر.',
      eta: '30 دقيقة للوصول',
      warranty: 'ضمان حقيقي يصل إلى سنة'
    },
    lighting: {
      title: 'تركيب ثريات وسبوت لايت وإضاءة مخفية',
      advice: 'تركيب احترافي بدون تكسير أو تشويه للجبس، مع استخدام محولات أصلية ومفاتيح ذكية أو دايمر متوافقة مع إضاءة LED.',
      eta: 'حسب الموعد أو فوري',
      warranty: 'ضمان جودة التركيب والتوصيل'
    },
    wiring: {
      title: 'تأسيس وتمديد كهرباء القسائم والديوانيات',
      advice: 'تمديد كيبلات معتمدة مطابقة لمواصفات وزارة الكهرباء والماء الكويتية (MEW) مع تأريض كامل (Earthing) ومخطط توزيع أحمال واضح.',
      eta: 'معاينة مجانية في نفس اليوم',
      warranty: 'ضمان شامل على التأسيس'
    },
    appliances: {
      title: 'تمديد خط مستقل للأفران والمكيفات والسخانات',
      advice: 'سحب خط مستقل بسماكة مناسبة (4mm / 6mm) من الطبلون مع قاطع مخصص ومفتاح 45 أمبير لتحمل التشغيل المستمر في صيف الكويت.',
      eta: '25 - 35 دقيقة',
      warranty: 'ضمان أمان وتحمل الأحمال'
    }
  };

  function showToast(message) {
    let toast = document.getElementById('kw-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kw-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  function buildWhatsAppUrl(messageText) {
    return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(messageText);
  }

  // 1. قائمة الجوال
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuBtn && mobileDrawer) {
    const iconOpen = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    const iconClose = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    function setMenuState(isOpen) {
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
      menuBtn.innerHTML = isOpen ? iconClose : iconOpen;
      mobileDrawer.classList.toggle('is-open', isOpen);
    }

    menuBtn.addEventListener('click', function () {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!expanded);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });
  }

  // 2. نموذج الطلب السريع (Hero & Contact Forms)
  document.querySelectorAll('form[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const gov = (form.querySelector('[name="governorate"]') || {}).value || 'غير محدد';
      const service = (form.querySelector('[name="service"]') || {}).value || 'فحص وصيانة كهرباء';
      const customerPhone = ((form.querySelector('[name="phone"]') || {}).value || '').trim();
      const notes = ((form.querySelector('[name="notes"]') || {}).value || '').trim();

      if (!customerPhone || customerPhone.replace(/\D/g, '').length < 8) {
        showToast('يرجى إدخال رقم هاتف كويتي صحيح (8 أرقام)');
        const phoneInput = form.querySelector('[name="phone"]');
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (typeof window.kwTrackConversion === 'function') {
        window.kwTrackConversion('leadForm', {
          governorate: gov,
          service_type: service
        });
      }

      const msgLines = [
        'مرحباً، أطلب فني كهربائي من الموقع:',
        '• الخدمة المطلوبة: ' + service,
        '• المحافظة/المنطقة: ' + gov,
        '• رقم التواصل: ' + customerPhone
      ];
      if (notes) msgLines.push('• تفاصيل إضافية: ' + notes);

      showToast('تم تجهيز طلبك! جارٍ تحويلك للواتساب لتأكيد موقعك...');
      const waUrl = buildWhatsAppUrl(msgLines.join('\n'));
      setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }, 350);
    });
  });

  // 3. أداة التشخيص الذكي والتقدير الفوري
  const estIssue = document.getElementById('est-issue');
  const estProperty = document.getElementById('est-property');
  const estGov = document.getElementById('est-gov');
  const estTitle = document.getElementById('est-result-title');
  const estAdvice = document.getElementById('est-result-advice');
  const estEta = document.getElementById('est-result-eta');
  const estWarranty = document.getElementById('est-result-warranty');
  const estWaBtn = document.getElementById('est-wa-btn');

  function updateEstimator() {
    if (!estIssue || !estTitle) return;
    const issueKey = estIssue.value;
    const data = DIAGNOSTIC_DATA[issueKey] || DIAGNOSTIC_DATA.short;
    const propText = estProperty ? estProperty.options[estProperty.selectedIndex].text : 'منزل';
    const govText = estGov ? estGov.options[estGov.selectedIndex].text : 'الكويت';

    estTitle.textContent = data.title;
    estAdvice.textContent = data.advice;
    estEta.textContent = data.eta;
    estWarranty.textContent = data.warranty;

    if (estWaBtn) {
      const msg = [
        'السلام عليكم، أحتاج فني كهربائي:',
        '• المشكلة/الخدمة: ' + data.title,
        '• نوع العقار: ' + propText,
        '• المنطقة: ' + govText
      ].join('\n');
      estWaBtn.href = buildWhatsAppUrl(msg);
    }
  }

  if (estIssue) {
    [estIssue, estProperty, estGov].forEach((el) => {
      if (el) el.addEventListener('change', updateEstimator);
    });
    updateEstimator();
  }

  // 4. تبويبات محافظات الكويت وعرض المناطق
  const govTabs = document.querySelectorAll('[data-gov-tab]');
  const govTitleEl = document.getElementById('gov-panel-title');
  const govEtaEl = document.getElementById('gov-panel-eta');
  const govNoteEl = document.getElementById('gov-panel-note');
  const govAreasEl = document.getElementById('gov-panel-areas');

  function renderGovPanel(govKey) {
    const info = KUWAIT_GOVERNORATES[govKey];
    if (!info || !govAreasEl) return;

    govTabs.forEach((btn) => {
      const active = btn.getAttribute('data-gov-tab') === govKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (govTitleEl) govTitleEl.textContent = info.name;
    if (govEtaEl) govEtaEl.textContent = 'متوسط الوصول: ' + info.eta;
    if (govNoteEl) govNoteEl.textContent = info.note;

    govAreasEl.innerHTML = '';
    info.areas.forEach((area) => {
      const a = document.createElement('a');
      a.className = 'area-chip';
      a.href = buildWhatsAppUrl('مرحباً، أحتاج فني كهربائي في منطقة ' + area + ' (' + info.name + ')');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('data-placement', 'area_chip');
      a.innerHTML = '<span aria-hidden="true">⚡</span><span>كهربائي ' + area + '</span>';
      govAreasEl.appendChild(a);
    });
  }

  if (govTabs.length) {
    govTabs.forEach((tab) => {
      tab.addEventListener('click', function () {
        renderGovPanel(tab.getAttribute('data-gov-tab'));
      });
    });
    renderGovPanel('capital');
  }

  // 5. بحث المناطق في صفحة areas.html
  const areaSearchInput = document.getElementById('area-search-input');
  const areaDirectoryEl = document.getElementById('areas-directory');
  if (areaDirectoryEl) {
    function renderAllAreas(filterText) {
      const q = (filterText || '').trim();
      areaDirectoryEl.innerHTML = '';
      let matchCount = 0;

      Object.keys(KUWAIT_GOVERNORATES).forEach((key) => {
        const gov = KUWAIT_GOVERNORATES[key];
        const filtered = q
          ? gov.areas.filter((a) => a.includes(q) || gov.name.includes(q))
          : gov.areas;

        if (!filtered.length) return;
        matchCount += filtered.length;

        const card = document.createElement('section');
        card.className = 'gov-panel';
        card.style.marginBottom = '1.25rem';

        const head = document.createElement('div');
        head.className = 'gov-panel__head';
        head.innerHTML =
          '<div><h2 style="margin-bottom:0.25rem;font-size:1.3rem;">' + gov.name + '</h2>' +
          '<p style="margin:0;color:#475569;font-size:0.94rem;">' + gov.note + '</p></div>' +
          '<span class="rating-pill" style="background:#0d1424;color:#fbbf24;">متوسط الوصول: ' + gov.eta + '</span>';

        const chips = document.createElement('div');
        chips.className = 'area-chips';
        filtered.forEach((area) => {
          const link = document.createElement('a');
          link.className = 'area-chip';
          link.href = buildWhatsAppUrl('مرحباً، أطلب فني كهربائي في ' + area + ' - ' + gov.name);
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.setAttribute('data-placement', 'areas_directory');
          link.textContent = '⚡ كهربائي ' + area;
          chips.appendChild(link);
        });

        card.appendChild(head);
        card.appendChild(chips);
        areaDirectoryEl.appendChild(card);
      });

      if (!matchCount) {
        const empty = document.createElement('div');
        empty.className = 'gov-panel';
        empty.style.textAlign = 'center';
        empty.innerHTML =
          '<p style="margin-bottom:1rem;font-weight:700;">لم نجد اسماً مطابقاً في القائمة، لكننا نغطي جميع مناطق الكويت بلا استثناء!</p>' +
          '<a class="btn btn-primary" href="tel:+965' + PHONE + '">اتصل مباشرة: ' + PHONE + '</a>';
        areaDirectoryEl.appendChild(empty);
      }
    }

    renderAllAreas('');
    if (areaSearchInput) {
      areaSearchInput.addEventListener('input', function () {
        renderAllAreas(areaSearchInput.value);
      });
    }
  }

  // 6. الأسئلة الشائعة (Accordion)
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const b = openItem.querySelector('.faq-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
