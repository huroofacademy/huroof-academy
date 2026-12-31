/* ==========================================================================
   Huroof International Academy (أكاديمية حروف الدولية)
   Interactive Core: Bilingual AR/EN, Dark/Light Theme, Compass, Goal Wizard,
   Testimonials, FAQ Accordion, Modals & Shared Navigation
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG = 'huroof_lang';
  const STORAGE_THEME = 'huroof_theme';

  // Full Bilingual Dictionary for [data-i18n] keys
  const I18N = {
    ar: {
      brand_ar: 'أكاديمية حروف الدولية',
      brand_en: 'HUROOF INTERNATIONAL ACADEMY',
      nav_programs: 'البرامج التدريبية',
      hdr_wa: '💬 واتساب',
      dd_cert: '🎓 الشهادة والاعتماد',
      cert_pill: 'الاعتماد والشهادة',
      cert_title: 'الشهادة والاعتماد',
      cert_sub: 'شهادة إتمام بتتسلّم بعد إنهاء البرنامج، باعتماد أكاديمي موثّق.',
      cert_card_t: 'شهادة إتمام من الأكاديمية',
      cert_card_d: 'بتتصدر بعد إتمام المحاضرات والتطبيقات العملية المطلوبة في البرنامج.',
      cert_p1: 'اسم المتدرب بيظهر على الشهادة زي ما هو مسجّل عندنا.',
      cert_p2: 'الاعتماد من وحدة الترجمة والتدريب (TTU) – كلية اللغات والترجمة، جامعة الأزهر.',
      cert_p3: 'الشهادة بتتصدر بعد استكمال متطلبات البرنامج، مش بمجرد الحضور.',
      cert_side_t: 'اعتماد أكاديمي موثّق',
      cert_side_d: 'الشهادة صادرة من أكاديمية حروف الدولية، ومعتمدة من وحدة الترجمة والتدريب (TTU) بكلية اللغات والترجمة، جامعة الأزهر.',
      cert_side_q: '«المعلم المتمكّن هو اللي بيوصل العلم بأسلوب يخلّي الطالب يحب الحصة ويستناها.» — د. بهاء الدين محمد المتولي',
      cert_side_btn: 'اسأل عن الشهادة والاعتماد ←',
      nav_portals: 'بوابات الأكاديمية ▾',
      nav_library: 'المكتبة والسبورة ▾',
      nav_about: 'عن الأكاديمية ▾',
      dd_catalog: '📚 كتالوج البرامج والدورات',
      dd_riwaq: '🎓 الدورات التسع للدبلومة',
      dd_events: '🎙️ اللقاءات المجانية المباشرة',
      dd_lib: '✏️ السبورة التفاعلية لأكاديمية حروف ↗',
      dd_ebook: '📚 كتاب الدراسات الإسلامية التفاعلي (PDF)',
      dd_test: '🎯 اختبار تحديد المستوى المجاني',
      dd_lexicon: '🗣️ 500 جملة إنجليزية صفية',
      dd_founder: '👤 التعريف بالأكاديمية والمؤسس',
      dd_contact: '💬 تواصل معنا مباشرة',
      lang_btn: 'EN',

      hero_badge: 'أكاديمية دولية متخصصة منذ 2021 · شهادة معتمدة من وحدة الترجمة والتدريب (TTU) – جامعة الأزهر',
      hero_h1_1: 'تأهَّل لتعليم القرآن والعربية للناطقين بغيرها ',
      hero_h1_gold: 'باحتراف وثقة.',
      hero_sub: 'من الدبلومة الشاملة (9 دورات متكاملة في 2.5–3 شهور) بإشراف د. بهاء الدين محمد المتولي، إلى المعايشة العملية وبناء مسارك المستقل؛ نؤهلك خطوة بخطوة لتدريس القرآن والتجويد ونور البيان والدراسات الإسلامية أونلاين لطلاب من كل العالم.',
      hero_cta1: 'اكتشف الدبلومة والبرامج ←',
      hero_cta2: 'استكشف خريطة الأكاديمية ↓',
      strip_test_q: '🎯 متردد بسبب مستواك في الإنجليزية؟',
      strip_test_a: 'جرّب اختبار تحديد المستوى المجاني (6 دقائق) ←',
      stat1_num: 'منذ 2011',
      stat1_lbl: 'تدريس للناطقين بغير العربية',
      stat2_num: 'تأسست 2021',
      stat2_lbl: '100% دراسة أونلاين · 2.5–3 شهور',
      stat3_num: 'شهادة معتمدة',
      stat3_lbl: 'TTU – كلية اللغات والترجمة، الأزهر',
      founder_card_name: 'د. بهاء الدين محمد المتولي',
      founder_card_role: 'مؤسس أكاديمية حروف الدولية · مجاز في روايتي شعبة وحفص · يدرّس لغير الناطقين بالعربية منذ 2011',

      compass_pill: 'منظومة أكاديمية حروف المتكاملة',
      compass_title: 'بوصلة بوابات أكاديمية حروف الدولية الست',
      compass_desc: 'منظومة مترابطة تجمع بين التأهيل العلمي، والتدريب العملي، واللغة الإنجليزية الصفية، وأدوات الذكاء الاصطناعي والسبورة الذكية في مكان واحد.',
      compass_hint: '◆ مرّر المؤشر لإيقاف الدوران، واضغط على أي بوابة للدخول المباشر',
      p_programs: 'البرامج التدريبية',
      p_riwaq: 'الدورات التسع',
      p_lib: 'السبورة التفاعلية',
      p_events: 'اللقاءات المجانية',
      p_test: 'اختبار المستوى',
      p_lexicon: '500 جملة صفية',

      goal_pill: 'ابدأ من هنا · اختر مسارك بثقة',
      goal_title: 'ما هدفك من التدريب؟',
      goal_sub: 'لا تقلق إن لم تعرف أي برنامج يناسبك بعد — اختر هدفك الحالي لنوجّهك فورًا إلى المسار الأنسب لك.',
      g1_t: 'أريد دخول المجال والتأهيل من الصفر.',
      g1_d: 'مسار متكامل يجمع التأسيس الرقمي، ومنهج القاعدة التأسيسية، والتدريب العملي، والعمل المستقل.',
      g2_t: 'أريد تطوير مهاراتي في التعليم الرقمي.',
      g2_d: 'إدارة الحصة عن بُعد، وفهم نفسية الطالب الأجنبي، وتوظيف أدوات Zoom والسبورة الذكية باحتراف.',
      g3_t: 'أريد التخصص في منهج التأسيس والقراءة.',
      g3_d: 'منهجية تدريس القراءة العربية والتأسيس لغير الناطقين بها خطوة بخطوة (20 محاضرة تطبيقية).',
      g4_t: 'أحتاج إلى تدريب عملي ومعايشة حقيقية.',
      g4_d: '26 جلسة معايشة، و20 برومبت عمليًا بالذكاء الاصطناعي.',
      g5_t: 'أريد بناء عملي المستقل واستقطاب الطلاب.',
      g5_d: 'اجتياز المقابلات، وإدارة العمل الحر، وبناء هويتك المهنية الدولية وتسويق خدماتك بثبات.',
      g6_t: 'أريد تحسين لغتي الإنجليزية داخل الحصة.',
      g6_d: 'امتلك أهم 500 جملة إنجليزية عملية لإدارة الحصة القرآنية والتواصل مع الطالب وولي الأمر.',
      goal_back: '↩ العودة إلى الاختيارات',

      prog_pill: 'الدبلومة الشاملة والبرامج المتخصصة',
      prog_title: 'الدبلومة الشاملة (9 دورات) وبرامج التأهيل في أكاديمية حروف الدولية',
      prog_sub: 'ادرس الدبلومة الشاملة المعتمدة من وحدة الترجمة والتدريب (TTU) بجامعة الأزهر خلال 2.5–3 شهور أونلاين مع متابعة فردية، أو اختر أي مسار يناسب احتياجك.',
      comp_badge: 'EST. 2021 · 9 دورات متكاملة · شهادة معتمدة من جامعة الأزهر (TTU)',
      comp_title: 'الدبلومة الشاملة لتأهيل معلمي القرآن الكريم والتجويد ونور البيان والدراسات الإسلامية للناطقين بغيرها',
      comp_desc: 'برنامج متكامل (2.5–3 شهور أونلاين) يجمع 9 دورات تخصصية، وورش Preply وCanva والعمل المستقل، وتدريب عملي مكثف بإشراف د. بهاء الدين محمد المتولي.',
      comp_btn1: 'تفاصيل البرنامج الشامل ←',
      comp_btn2: 'تواصل عبر واتساب',
      util1_badge: '✦ دليل المسارات التعليمية',
      util1_title: 'كتالوج البرامج وأنظمة الدراسة',
      util1_desc: 'قارن بين «نظام العمود» المتدرج والمنضبط وبين «النظام الحر» المرن، واكتشف تفاصيل كل مسار وأسعاره.',
      util1_btn: 'استعرض الكتالوج الكامل ←',
      util2_badge: '🎁 تجربة مجانية · 24 ساعة',
      util2_title: 'نظام العمود التفاعلي (84 يومًا)',
      util2_desc: 'مسار متدرج (84 يومًا) يجمع المحاضرات والواجبات وجلسات المعايشة بمتابعة منتظمة، وتقدر تطلب تجربة 24 ساعة عبر واتساب.',
      util2_btn: 'اطلب تجربة 24 ساعة عبر واتساب ←',
      m1_val: '4 دورات أساسية',
      m1_lbl: 'منهج متدرج ومتكامل',
      m2_val: 'نحو 70 ساعة',
      m2_lbl: 'محتوى علمي وتطبيقي',
      m3_val: '26 حصة عملية',
      m3_lbl: 'معايشة وتطبيق فعلي',
      m4_val: 'شهادة إتمام معتمدة',
      m4_lbl: 'من أكاديمية حروف الدولية',

      st1_badge: 'المرحلة ١ · 6 محاضرات',
      st1_t: 'المعلم الرقمي المحترف',
      st1_d: 'التأسيس التربوي والتقني لإدارة الفصول الافتراضية، وفهم نفسية الطالب الأجنبي، واستخدام Zoom والأدوات الرقمية باحتراف.',
      st2_badge: 'المرحلة ٢ · 20 محاضرة + كتاب',
      st2_t: 'إعداد معلم القاعدة التأسيسية',
      st2_d: 'منهجية شاملة لتدريس الحروف والمخارج والهجاء والقراءة العربية لغير الناطقين بها، مع الكتاب المؤلَّف و20 اختبارًا تقييميًا.',
      st3_badge: 'المرحلة ٣ · 26 حصة / 60 محطة',
      st3_t: 'التدريب العملي والمعايشة',
      st3_d: 'ممارسة حقيقية تكسر رهبة الكاميرا: 26 معايشة يومية، و20 برومبت تفاعليًا بالذكاء الاصطناعي.',
      st4_badge: 'المرحلة ٤ · 6 محاضرات',
      st4_t: 'المعلم المستقل',
      st4_d: 'صناعة الهوية المهنية، واجتياز مقابلات الأكاديميات والديمو سيشن، وإدارة الجوانب المالية والتقنية واستقطاب الطلاب.',
      prog_discover: 'اكتشف البرنامج ←',

      solo1_badge: 'كورس مستقل · الإنجليزية الصفية',
      solo1_t: '500 جملة إنجليزية يحتاج إليها كل معلم داخل الفصل',
      solo1_d: 'دليل عملي صوتي ونصي يغطي لغة الترحيب، وإدارة الحصة، وتصحيح التلاوة والتجويد، والتواصل الراقي مع ولي الأمر.',
      solo1_btn: 'تفاصيل الكورس ←',
      solo2_badge: 'أداة مجانية · 6 دقائق',
      solo2_t: 'اختبار تحديد المستوى المجاني في الإنجليزية الصفّية',
      solo2_d: 'قيّم جاهزيتك اللغوية في مواقف الحصة الحقيقية واحصل على نتيجتك الفورية وتوصية مخصصة لمسارك.',
      solo2_btn: 'ابدأ الاختبار الآن ←',

      skills_pill: 'الأثر التطبيقي للتأهيل',
      skills_title: 'ماذا ستكتسب من رحلتك التدريبية؟',
      skills_sub: 'مهارات مهنية واقعية تبني جاهزيتك الفعلية للتدريس عن بُعد بكفاءة وثقة.',
      sk1: 'فهم طبيعة تعليم القرآن والعربية لغير الناطقين بهما.',
      sk2: 'التعامل مع الطلاب من ثقافات مختلفة بوعي واحتراف.',
      sk3: 'إدارة الفصول الافتراضية وتنظيم وقت الحصة بمرونة.',
      sk4: 'استخدام الأدوات الرقمية وتقنيات التعليم عن بُعد بثقة.',
      sk5: 'تعليم القراءة والتأسيس وفق منهجية تدريجية واضحة.',
      sk6: 'إدارة الحصة والتفاعل مع الطالب وتصحيح الأخطاء دون إحباط.',
      sk7: 'التعامل الهادئ والمرن مع المواقف التعليمية الطارئة.',
      sk8: 'اكتساب خبرة عملية عبر المعايشة والتطبيق الفعلي.',
      sk9: 'بناء الهوية المهنية المستقلة ومسار عمل منظم.',

      how_pill: 'خطوات واضحة ومباشرة',
      how_title: 'كيف تبدأ رحلتك معنا؟',
      how_sub: 'ثلاث خطوات منظمة تنقلك من التردد إلى الانطلاق العملي بثقة.',
      st_01_t: 'حدّد هدفك التدريبي',
      st_01_d: 'اختر هدفك من أداة التوجيه أو اجتز اختبار تحديد المستوى المجاني لتعرف نقطة انطلاقك الدقيقة.',
      st_02_t: 'تعرّف على تفاصيل المسار',
      st_02_d: 'اطّلع على كتالوج البرامج وقارن بين نظام العمود والنظام الحر أو تواصل مباشرة مع فريق الإرشاد.',
      st_03_t: 'أكّد اشتراكك واستلم جدولك',
      st_03_d: 'تواصل مع فريق الأكاديمية عبر واتساب لتأكيد الاشتراك، وتستلم جدول المحاضرات وجلسات المعايشة وروابط الحضور.',

      trust_pill: 'القيادة الأكاديمية والتأصيل العلمي',
      trust_title: 'مؤسس الأكاديمية والقيادة العلمية',
      trust_sub: 'بقيادة الدكتور بهاء الدين محمد المتولي، خبرة ميدانية في تعليم القرآن والتجويد لغير الناطقين بالعربية منذ عام 2011.',
      founder_bio_title: 'الدكتور / بهاء الدين محمد المتولي',
      founder_bio_sub: 'مؤسس ومدير أكاديمية حروف الدولية (EST. 2021) · مجاز في روايتي شعبة وحفص',
      founder_bio_desc: 'معلم القرآن الكريم والتجويد للناطقين بغير العربية منذ عام 2011، وحاصل على إجازة في روايتي شعبة وحفص. يقدّم رسالة «المعلم المتمكّن هو اللي بيوصل العلم بأسلوب يخلّي الطالب يحب الحصة ويستناها» عبر تأهيل عملي متكامل.',
      cred1: '📖 إجازة في روايتي شعبة وحفص',
      cred2: '🌍 تدريس للناطقين بغير العربية منذ 2011',
      cred3: '🎓 اعتماد TTU – كلية اللغات والترجمة، جامعة الأزهر',
      cred4: '💻 متابعة فردية + تدريب عملي مكثف',
      bio_btn: '📜 قراءة السيرة العلمية والمهنية الكاملة',

      comm_pill: 'بيئة تعلم متكاملة ومجانية للمعلمين',
      comm_title: 'بوابات المجتمع والمعرفة والأدوات التفاعلية',
      comm_sub: 'أدوات عملية ومجتمعات علمية تدعم المعلم يوميًا داخل الحصة وخارجها.',
      port1_t: '🎙️ اللقاءات المجانية المباشرة',
      port1_d: 'لقاءات مباشرة عبر Zoom مع د. بهاء الدين المتولي لمناقشة تحديات الحصة وتطبيقات التدريس، تُعلن مواعيدها أولًا بأول.',
      port2_t: '📖 المكتبة العلمية والسبورة الذكية',
      port2_d: 'سبورة PDF ذكية، ومصحف تفاعلي كامل بـ 114 سورة، وألعاب القاعدة التأسيسية، وكتب ومقررات PDF جاهزة للعرض.',

      faq_pill: 'إجابات وافية ومباشرة',
      faq_title: 'الأسئلة الشائعة',
      faq_sub: 'كل ما تحتاج إلى معرفته قبل الانضمام إلى أكاديمية حروف الدولية.',

      fcta_t: 'جاهز لبدء خطوتك القادمة في التأهيل المهني؟',
      fcta_d: 'انضم إلى مجتمع أكاديمية حروف الدولية بقيادة د. بهاء الدين محمد المتولي، وابدأ رحلتك نحو الاحتراف والاستقلال المهني.',
      fcta_b1: 'اكتشف تفاصيل البرامج التدريبية ←',
      fcta_b2: 'تحدث مع الأكاديمية عبر واتساب',

      foot_about: 'أكاديمية دولية متخصصة في تأهيل وإعداد معلمي القرآن الكريم واللغة العربية للناطقين بغيرها، أسسها الدكتور بهاء الدين محمد المتولي وفق منهج علمي وتطبيقي متكامل.',
      foot_col1: 'البرامج التدريبية',
      foot_col2: 'بوابات الأكاديمية والموارد',
      foot_copy: '© 2026 أكاديمية حروف الدولية — بإدارة د. بهاء الدين محمد المتولي. جميع الحقوق محفوظة.',
      wa_float: 'محتار تبدأ منين؟ اسألنا — تواصل مباشر عبر واتساب',
      side_tab: 'بوابات حروف',
      vid_badge: '🎬 الفيديو التعريفي الرسمي · EST. 2021',
      vid_title: 'شاهد التعريف بالدبلومة الشاملة لمعلمي القرآن الكريم',
      vid_desc: '«المعلم المتمكّن هو اللي بيوصل العلم بأسلوب يخلّي الطالب يحب الحصة ويستناها.» — د. بهاء الدين محمد المتولي. شهادة إتمام معتمدة من وحدة الترجمة والتدريب (TTU) – كلية اللغات والترجمة، جامعة الأزهر.',
      vid_btn1: '💬 استفسر عبر واتساب (01004566441)',
      vid_btn2: 'تصفّح الدورات التسع ←',
      d1_t: 'دورة القرآن الكريم',
      d1_d: 'إتقان التلاوة والمخارج والصفات وضبط خطة الحفظ والمراجعة للطلاب.',
      d2_t: 'دورة نور البيان كاملة',
      d2_d: 'تأسيس غير الناطقين بالعربية في القراءة والهجاء من الحرف الأول خطوة بخطوة.',
      d3_t: 'دورة الفواصل بالإنجليزي',
      d3_d: 'شرح علامات الوقف والابتداء ورؤوس الآيات باللغة الإنجليزية داخل الحصة.',
      d4_t: 'دورة التجويد بالإنجليزي كاملة',
      d4_d: 'أحكام النون والميم والمدود والمخارج والصفات وتطبيقها العملي بالإنجليزية.',
      d5_t: 'تصميم الألعاب التعليمية التفاعلية',
      d5_d: 'أدوات مبتكرة لربط المفردات القرآنية والعربية بأنشطة ممتعة للأطفال.',
      d6_t: 'اللغة العربية للناطقين بغيرها',
      d6_d: 'تدريس المهارات الأربع وبناء خطط الدروس وإدارة المستويات المتفاوتة.',
      d7_t: 'إدارة الحصة بالإنجليزي',
      d7_d: 'اللغة الصفية الكاملة على Zoom وإدارة التفاعل والتواصل مع ولي الأمر.',
      d8_t: 'الدراسات الإسلامية بالإنجليزية',
      d8_d: 'العقيدة والفقه والسيرة بلغة إنجليزية مبسطة تناسب الناشئة والأجانب.',
      d8_book: '📚 تصفّح الكتاب التفاعلي (PDF) ↗',
      d9_t: 'تصميم احترافي (Canva) + Preply',
      d9_d: 'تصميم المواد التعليمية والإنفوجرافيك والعمل على منصة Preply وتأسيس أكاديميتك.',
      faq1_q: '1. لمن صُممت برامج أكاديمية حروف الدولية؟',
      faq1_a: 'صُممت لخريجي الكليات الشرعية والعربية، وحفاظ القرآن الكريم، وكل معلم أو معلمة يرغب في تأهيل نفسه علميًا وتقنيًا لتدريس القرآن والعربية للناطقين بغيرها أونلاين باحتراف.',
      faq2_q: '2. هل تناسب البرامج المبتدئين الذين لم يدرّسوا أونلاين من قبل؟',
      faq2_a: 'نعم، تبدأ المسارات في الدبلومة الشاملة من الصفر التام في التعامل مع الأدوات الرقمية وإدارة الفصول الافتراضية وصولاً للتدريب العملي والانطلاق المستقل.',
      faq3_q: '3. ما الفرق بين «نظام العمود» والنظام الحر في الدراسة؟',
      faq3_a: '«نظام العمود» هو مسار متدرج يجمع بين المحاضرات والواجبات وجلسات المعايشة بإشراف منتظم، بينما يمنحك «النظام الحر» الوصول الكامل للدراسة وفق جدولك الشخصي المرن.',
      faq4_q: '4. كيف يتم التدريب العملي وهل المجتمعات منفصلة؟',
      faq4_a: 'نعم، مجتمعات المعايشة العملية مفصولة تمامًا (مجتمع خاص بالرجال ومجتمع خاص بالسيدات)، وتضم جلسات معايشة وتطبيق فعلي مع متابعة فردية لكل متدرب.',
      faq5_q: '5. إيه الفرق بين البرامج التدريبية و«رواق حروف للمعلمين»؟',
      faq5_a: 'البرامج التدريبية هي المسارات المدفوعة اللي بتتدرّس فيها المحاضرات والتطبيقات العملية، أما «رواق حروف» فهو مجتمع مفتوح ومجاني لجميع المعلمين لتبادل الخبرات وفرص العمل.',
      faq6_q: '6. ما مدة الدبلومة الشاملة وكيف تُقدَّم المحاضرات؟',
      faq6_a: 'تمتد الدبلومة الشاملة من 2.5 إلى 3 شهور أونلاين بالكامل، مع محاضرات مسجلة عالية الجودة في مجموعة الدفعة وتطبيق عملي مكثف ومتابعة فردية.',
      faq8_q: '8. هل توفر الأكاديمية تدريباً على العمل الحر ومنصة Preply؟',
      faq8_a: 'نعم، تشمل الدبلومة ورش عمل تطبيقية لمنصة Preply وتصميم البروفايل والإنفوجرافيك وتأسيس أكاديميتك الخاصة، مع فرص عمل عبر الأكاديمية عند الحاجة.',
      faq9_q: '9. ما شروط الاعتماد والشهادة من أكاديمية حروف الدولية؟',
      faq9_a: 'الشهادة: «{{ACCREDITATION}}»، وبتتصدر بعد إتمام الدورات والتطبيقات العملية المطلوبة.',
      faq10_q: '10. ما طرق الدفع المتاحة وهل يوجد تقسيط؟',
      faq10_a: 'تتحدد الرسوم وقت التواصل حسب العرض الحالي، والدفع متاح عبر إنستاباي (InstaPay) وفودافون كاش (Vodafone Cash) مع إتاحة نظام التقسيط.',
      faq11_q: '11. كيف أتواصل مع فريق الأكاديمية للاستفسار قبل التسجيل؟',
      faq11_a: 'تواصل مباشرة عبر واتساب على الرقم 01004566441 أو عبر البريد الإلكتروني huroofacademy2024@gmail.com أو صفحة الأكاديمية الرسمية على فيسبوك.',
      port1_cta: 'دخول بوابة اللقاءات ←',
      port2_cta: 'افتح السبورة التفاعلية ↗',
      port2_ebook: '📚 كتاب الدراسات الإسلامية (PDF) ←',
      f_l1: 'الدبلومة الشاملة (9 دورات)',
      f_l2: 'المعلم الرقمي المحترف',
      f_l3: 'إعداد معلم نور البيان والتأسيس',
      f_l4: 'التدريب العملي والمعايشة',
      f_l5: 'المعلم المستقل + Preply',
      f_l6: '500 جملة إنجليزية صفية',
      f_r3: 'اختبار تحديد المستوى المجاني',
      f_r4: 'مستكشف الدورات التسع',
      f_r5: 'السبورة التفاعلية لأكاديمية حروف',
      f_ebook: '📚 كتاب الدراسات الإسلامية التفاعلي (PDF)',
      f_r6: 'اللقاءات المجانية المباشرة',
      f_wa: 'واتساب الأكاديمية: 01004566441',
      f_mail: 'البريد: huroofacademy2024@gmail.com',
      f_fb: 'صفحة الأكاديمية على فيسبوك',
      priv_link: 'سياسة الخصوصية',
      terms_link: 'شروط الاستخدام',
      muj_btn: 'مجيب',
      muj_title: '🤖 مجيب — مساعد أكاديمية حروف',
      muj_sub: 'إجابات فورية عن الدبلومة والدورات',
      muj_welcome: 'مرحبًا بك في أكاديمية حروف الدولية! اختر أحد الأسئلة الشائعة بالأسفل لأجيبك فورًا.',
      muj_q1: 'إيه الدبلومة؟',
      muj_q2: 'المدة والنظام',
      muj_q3: 'الشهادة والاعتماد',
      muj_q4: 'الرسوم والتقسيط',
      muj_q5: 'إزاي أشترك؟',
      priv_title: 'سياسة الخصوصية — أكاديمية حروف الدولية',
      priv_body: 'تحترم أكاديمية حروف الدولية خصوصية جميع المتدربين والزوار؛ وتُستخدم بيانات التسجيل (الاسم، البريد الإلكتروني، رقم الهاتف) حصريًا لإصدار كود التفعيل، وتنسيق جلسات المعايشة، وإصدار الشهادات المعتمدة من وحدة الترجمة والتدريب (TTU) بجامعة الأزهر، ولا تُشارك مع أي جهة خارجية.',
      terms_title: 'شروط الاستخدام — أكاديمية حروف الدولية',
      terms_body: 'جميع المحاضرات والكتب التفاعلية وملفات الدبلومة الشاملة مخصصة للاستخدام الشخصي للمشترك فقط، ولا يجوز إعادة نشرها أو تداولها تجاريًا. تُراعى الضوابط الشرعية والمهنية داخل مجتمعات المعايشة المفصولة للرجال والسيدات.'
    },
    en: {
      brand_ar: 'Huroof International Academy',
      brand_en: 'FOUNDED BY DR. BAHAA EL-DIN EL-METWALLY',
      nav_programs: 'Programs',
      hdr_wa: '💬 WhatsApp',
      dd_cert: '🎓 Certificate & accreditation',
      cert_pill: 'Certificate & accreditation',
      cert_title: 'Certificate & accreditation',
      cert_sub: 'A certificate of completion awarded after you finish the program, with documented academic accreditation.',
      cert_card_t: 'Certificate of completion from the academy',
      cert_card_d: 'Issued once you complete the lectures and the practical requirements of the program.',
      cert_p1: 'The trainee name appears on the certificate exactly as registered with us.',
      cert_p2: 'Accredited by the Translation & Training Unit (TTU), Faculty of Languages and Translation, Al-Azhar University.',
      cert_p3: 'Issued after the program requirements are met, not merely on attendance.',
      cert_side_t: 'Documented academic accreditation',
      cert_side_d: 'The certificate is issued by Huroof International Academy and accredited by the Translation & Training Unit (TTU), Faculty of Languages and Translation, Al-Azhar University.',
      cert_side_q: '"A capable teacher delivers knowledge in a way that makes the student love the lesson and look forward to it." — Dr. Bahaa El-Metwally',
      cert_side_btn: 'Ask about the certificate →',
      nav_portals: 'Academy Portals ▾',
      nav_library: 'Library & Blog ▾',
      nav_about: 'About ▾',
      dd_catalog: '📚 Programs & Study Catalog',
      dd_riwaq: '🎓 All 9 Diploma Courses',
      dd_events: '🎙️ Live Free Seminars',
      dd_lib: '✏️ Huroof Interactive Whiteboard ↗',
      dd_ebook: '📚 Interactive Islamic Studies Book (PDF)',
      dd_test: '🎯 Free Classroom English Level Test',
      dd_lexicon: '🗣️ 500 Classroom English Phrases',
      dd_founder: '👤 About Academy & Founder',
      dd_contact: '💬 Direct WhatsApp Support',
      lang_btn: 'عربي',

      hero_badge: 'Established 2021 · Certificate Accredited by TTU – Faculty of Languages & Translation, Al-Azhar University',
      hero_h1_1: 'Qualify to Teach Quran & Arabic to Non-Native Speakers ',
      hero_h1_gold: 'With Mastery.',
      hero_sub: 'From our Comprehensive Diploma (9 integrated courses over 2.5–3 months online) led by Dr. Bahaa El-Din Mohamed El-Metwally to live practice and freelance readiness — become a confident teacher students love waiting for.',
      hero_cta1: 'Explore Comprehensive Diploma →',
      hero_cta2: 'Explore Academy Map ↓',
      strip_test_q: '🎯 Unsure about your classroom English level?',
      strip_test_a: 'Take the Free 6-Minute Level Test →',
      stat1_num: 'Since 2011',
      stat1_lbl: 'Teaching Non-Native Speakers',
      stat2_num: 'EST. 2021',
      stat2_lbl: '100% Online · 2.5–3 Months',
      stat3_num: 'Al-Azhar TTU',
      stat3_lbl: 'Accredited Completion Certificate',
      founder_card_name: 'Dr. Bahaa El-Din Mohamed El-Metwally',
      founder_card_role: 'Founder of Huroof International Academy · Ijaza in Shu‘ba & Hafs · Teaching Non-Natives Since 2011',

      compass_pill: 'Huroof Integrated Ecosystem',
      compass_title: 'The Six Interactive Portals of Huroof International Academy',
      compass_desc: 'A unified ecosystem connecting academic pedagogy, peer immersion, classroom English, AI teaching simulation, and interactive digital whiteboards in one place.',
      compass_hint: '◆ Hover to pause rotation, click any portal node to open directly',
      p_programs: 'Training Programs',
      p_riwaq: '9 Courses',
      p_lib: 'Interactive Board',
      p_events: 'Free Seminars',
      p_test: 'Level Test',
      p_lexicon: '500 Phrases',

      goal_pill: 'Start Here · Choose Your Path',
      goal_title: 'What Is Your Training Goal?',
      goal_sub: 'Not sure which program fits you best? Select your current goal and we will immediately recommend your ideal track.',
      g1_t: 'I want to enter the field from scratch.',
      g1_d: 'Complete roadmap combining Digital Teacher, Foundation Qaida, Practical Immersion, and Independent Career.',
      g2_t: 'I want to master digital online teaching.',
      g2_d: 'Remote classroom management, cross-cultural student psychology, and professional Zoom & whiteboard tools.',
      g3_t: 'I want to specialize in Arabic reading foundation.',
      g3_d: 'Step-by-step methodology for teaching Arabic letters, articulation, and reading to non-natives (20 lectures).',
      g4_t: 'I need real practical training & immersion.',
      g4_d: '26 immersion sessions and 20 AI practical prompts.',
      g5_t: 'I want to build my independent teaching career.',
      g5_d: 'Passing academy interviews, demo sessions, freelance pricing, branding, and attracting international students.',
      g6_t: 'I want to improve my classroom English.',
      g6_d: 'Master 500 essential classroom English phrases for managing Quran lessons and communicating with parents.',
      goal_back: '↩ Back to All Options',

      prog_pill: 'Specialized Training Tracks',
      prog_title: 'The 4 Core Programs at Huroof International Academy',
      prog_sub: 'Enroll in the Comprehensive Program combining all four sequential stages, or select any individual track matching your needs.',
      comp_badge: 'Complete Track · Combines All 4 Programs Sequentially',
      comp_title: 'The Comprehensive Program for Qualifying Quran & Arabic Teachers for Non-Native Speakers',
      comp_desc: 'Start with Digital Teaching, Foundation Qaida, and Practical Immersion in parallel, then graduate through the Independent Teacher track under Dr. Bahaa El-Din El-Metwally.',
      comp_btn1: 'Comprehensive Details →',
      comp_btn2: 'Contact on WhatsApp',
      util1_badge: '✦ Study Systems Guide',
      util1_title: 'Programs Catalog & Study Modes',
      util1_desc: 'Compare the structured "Pillar System" (84 days) with the flexible "Open System" and explore detailed curricula.',
      util1_btn: 'Browse Full Catalog →',
      util2_badge: '🎁 24-Hour Free Trial',
      util2_title: 'Interactive Pillar System (84 Days)',
      util2_desc: 'A structured 84-day track combining lectures, assignments and immersion sessions with steady supervision; a 24-hour trial can be requested on WhatsApp.',
      util2_btn: 'Request a 24-hour trial on WhatsApp →',
      m1_val: '4 Core Courses',
      m1_lbl: 'Structured Sequential Curriculum',
      m2_val: '~70 Hours',
      m2_lbl: 'Academic & Applied Content',
      m3_val: '26 Live Sessions',
      m3_lbl: 'Real Practical Immersion',
      m4_val: 'Verified Certificate',
      m4_lbl: 'From Huroof International Academy',

      st1_badge: 'Stage 1 · 6 Lectures',
      st1_t: 'Professional Digital Teacher',
      st1_d: 'Pedagogical and technical foundations for virtual classrooms, international student psychology, and mastering Zoom & digital tools.',
      st2_badge: 'Stage 2 · 20 Lectures + Book',
      st2_t: 'Foundation Qaida Instructor',
      st2_d: 'Complete methodology for teaching Arabic letters, Makharij, and reading fluency to non-natives, with authored book & 20 quizzes.',
      st3_badge: 'Stage 3 · 26 Sessions / 60 Stops',
      st3_t: 'Practical Training & Immersion',
      st3_d: 'Real practice eliminating camera shyness: 26 daily immersions and 20 AI simulation prompts.',
      st4_badge: 'Stage 4 · 6 Lectures',
      st4_t: 'The Independent Teacher',
      st4_d: 'Personal branding, passing academy interviews & demo sessions, freelance finance/tech tools, and student acquisition.',
      prog_discover: 'Explore Program →',

      solo1_badge: 'Standalone Course · Classroom English',
      solo1_t: '500 Essential English Sentences Every Online Teacher Needs',
      solo1_d: 'Audio and text toolkit covering greetings, lesson control, Tajweed error correction, and polite communication with parents.',
      solo1_btn: 'Course Details →',
      solo2_badge: 'Free Tool · 6 Minutes',
      solo2_t: 'Free Classroom English Placement Test',
      solo2_d: 'Evaluate your readiness in authentic classroom scenarios and receive instant scoring plus a personalized study plan.',
      solo2_btn: 'Start Test Now →',

      skills_pill: 'Practical Qualification Impact',
      skills_title: 'What Will You Gain From Your Training Journey?',
      skills_sub: 'Real-world teaching competencies that prepare you to teach online globally with confidence.',
      sk1: 'Deep understanding of Quran & Arabic pedagogy for non-native learners.',
      sk2: 'Cultural intelligence when working with international students and parents.',
      sk3: 'Structured virtual classroom & time management skills.',
      sk4: 'Confident mastery of remote teaching tools and interactive boards.',
      sk5: 'Step-by-step Arabic reading & foundation instruction methodology.',
      sk6: 'Positive student engagement and gentle, effective error correction.',
      sk7: 'Calm, poised handling of unexpected classroom situations.',
      sk8: 'Hands-on experience through structured immersion and peer coaching.',
      sk9: 'A sustainable independent brand and organized freelance workflow.',

      how_pill: 'Clear & Direct Steps',
      how_title: 'How Do You Start Your Journey With Us?',
      how_sub: 'Three structured steps taking you from hesitation to confident online teaching.',
      st_01_t: 'Define Your Training Goal',
      st_01_d: 'Choose your goal above or complete the free placement test to pinpoint your exact starting level.',
      st_02_t: 'Explore Track Details',
      st_02_d: 'Browse the Programs Catalog, compare the Pillar vs. Open systems, or message our advisory team.',
      st_03_t: 'Confirm your enrolment and get your schedule',
      st_03_d: 'Message the academy team on WhatsApp to confirm your enrolment, and you receive the lecture schedule, immersion sessions and joining links.',

      trust_pill: 'Academic Leadership & Scholarly Foundation',
      trust_title: 'Academy Founder & Academic Leadership',
      trust_sub: 'Led by Dr. Bahaa El-Din Mohamed El-Metwally, teaching the Holy Quran and Tajweed to non-Arabic speakers since 2011.',
      founder_bio_title: 'Dr. Bahaa El-Din Mohamed El-Metwally',
      founder_bio_sub: 'Founder & Director of Huroof International Academy (EST. 2021) · Ijaza in Shu‘ba & Hafs',
      founder_bio_desc: 'Teacher of the Holy Quran and Tajweed for non-Arabic speakers since 2011, holding an Ijaza in both Shu‘ba and Hafs narrations. Guided by the principle: "A confident teacher delivers knowledge in a way that makes the student love the lesson and look forward to it."',
      cred1: '📖 Ijaza in Shu‘ba & Hafs Readings',
      cred2: '🌍 Teaching Non-Natives Since 2011',
      cred3: '🎓 Accredited by TTU – Al-Azhar University',
      cred4: '💻 1-on-1 Follow-Up & Intensive Practice',
      bio_btn: '📜 Read Full Academic Biography',

      comm_pill: 'Free Ecosystem for Teachers',
      comm_title: 'Community, Knowledge & Interactive Tools Portals',
      comm_sub: 'Practical free portals and scientific tools supporting teachers inside and outside the classroom.',
      port1_t: '🎙️ Live Free Weekly Seminars',
      port1_d: 'Live Zoom sessions with Dr. Bahaa El-Din El-Metwally covering real classroom challenges, with dates announced as they are set.',
      port2_t: '📖 Scientific Library & Smart Board',
      port2_d: 'Interactive PDF Whiteboard, 114-Surah Digital Mushaf, Foundation Qaida games, and ready-to-teach PDF books.',

      faq_pill: 'Clear & Direct Answers',
      faq_title: 'Frequently Asked Questions',
      faq_sub: 'Everything you need to know before joining Huroof International Academy.',

      fcta_t: 'Ready to Take Your Next Step Toward Teaching Mastery?',
      fcta_d: 'Join Huroof International Academy led by Dr. Bahaa El-Din Mohamed El-Metwally and build your confident international career.',
      fcta_b1: 'Explore Training Programs →',
      fcta_b2: 'Chat With Academy on WhatsApp',

      foot_about: 'An international online academy dedicated to qualifying Quran & Arabic teachers for non-native speakers, founded by Dr. Bahaa El-Din Mohamed El-Metwally on structured scholarly & practical methodology.',
      foot_col1: 'Training Programs',
      foot_col2: 'Academy Portals & Resources',
      foot_copy: '© 2026 Huroof International Academy — Directed by Dr. Bahaa El-Din Mohamed El-Metwally. All rights reserved.',
      wa_float: 'Not sure where to start? Chat on WhatsApp',
      side_tab: 'Huroof Portals',
      vid_badge: '🎬 Official Intro Video · EST. 2021',
      vid_title: 'Watch the Comprehensive Diploma Introduction for Quran Teachers',
      vid_desc: '"A confident teacher is the one who delivers knowledge in a way that makes the student love the lesson and look forward to it." — Dr. Bahaa El-Din El-Metwally. Accredited by TTU – Faculty of Languages & Translation, Al-Azhar University.',
      vid_btn1: '💬 Inquire via WhatsApp (01004566441)',
      vid_btn2: 'Browse All 9 Courses →',
      d1_t: 'The Holy Quran',
      d1_d: 'Correct recitation, Makharij & Sifat mastery, and structured memorization/revision plans.',
      d2_t: 'Complete Noor al-Bayan',
      d2_d: 'Step-by-step Noor al-Bayan method from the very first letter for non-Arabic speakers.',
      d3_t: 'Fawasil in English',
      d3_d: 'Explaining verse markers and Waqf & Ibtida rules in clear classroom English.',
      d4_t: 'Complete Tajweed in English',
      d4_d: 'Full Tajweed in English covering Noon, Meem, Mudood, Makharij, and live correction.',
      d5_t: 'Interactive Educational Games',
      d5_d: 'Designing engaging digital games for Quran and Arabic vocabulary tied to lesson goals.',
      d6_t: 'Arabic for Non-Native Speakers',
      d6_d: 'Teaching the four language skills, lesson planning, and mixed-level class control.',
      d7_t: 'Class Management in English',
      d7_d: 'Complete English classroom commands on Zoom and professional parent communication.',
      d8_t: 'Islamic Studies in English',
      d8_d: 'Aqeedah, Fiqh, and Seerah delivered in simple English with interactive activities.',
      d8_book: '📚 Open Interactive Book (PDF) ↗',
      d9_t: 'Canva Design + Preply Workshop',
      d9_d: 'Designing professional worksheets, infographics, and launching on Preply or your own academy.',
      faq1_q: '1. Who are Huroof International Academy programs designed for?',
      faq1_a: 'Designed for Quran memorizers, Arabic/Islamic studies graduates, and teachers seeking structured academic and technical qualification to teach non-native speakers online.',
      faq2_q: '2. Are the programs suitable for complete beginners in online teaching?',
      faq2_a: 'Yes, the Comprehensive Diploma starts from scratch in digital classroom setup, Zoom mastery, and step-by-step teaching methodology up to independent practice.',
      faq3_q: '3. What is the difference between the Pillar System and Open System?',
      faq3_a: 'The Pillar System follows a structured guided track with peer coaching, while the Open System unlocks all content immediately for flexible self-paced study.',
      faq4_q: '4. How is practical training conducted and are communities separated?',
      faq4_a: 'Yes, male and female practice circles are completely separated, featuring live demo teaching sessions and 1-on-1 instructor follow-up.',
      faq5_q: '5. What is the difference between the training programs and Teachers Riwaq?',
      faq5_a: 'The training programs are the paid tracks where lectures and practical work are taught, while Teachers Riwaq is a free open community for all teachers to share resources and job leads.',
      faq6_q: '6. How long is the Comprehensive Diploma and how are lectures delivered?',
      faq6_a: 'The Comprehensive Diploma spans 2.5 to 3 months 100% online, with recorded lectures in the cohort group, intensive practical training, and 1-on-1 follow-up.',
      faq8_q: '8. Does the academy train teachers on freelancing and Preply?',
      faq8_a: 'Yes, the Diploma includes practical workshops on Preply, professional infographics, launching your own online academy, and graduate work opportunities as needed.',
      faq9_q: '9. What is the accreditation of the completion certificate?',
      faq9_a: 'The certificate reads: “{{ACCREDITATION}}” and is issued once the required courses and practical work are completed.',
      faq10_q: '10. What payment methods are accepted and are installments available?',
      faq10_a: 'Fees are shared upon contact according to the current offer. Payments are accepted via InstaPay and Vodafone Cash, with installment plans available.',
      faq11_q: '11. How can I contact the academy team before enrolling?',
      faq11_a: 'Message us directly on WhatsApp at 01004566441, email huroofacademy2024@gmail.com, or visit our official Facebook page.',
      port1_cta: 'Open Seminars Portal →',
      port2_cta: 'Open Interactive Board ↗',
      port2_ebook: '📚 Islamic Studies Book (PDF) ←',
      f_l1: 'Comprehensive Diploma (9 Courses)',
      f_l2: 'Professional Digital Teacher',
      f_l3: 'Noor al-Bayan & Foundation Track',
      f_l4: 'Practical Training & Immersion',
      f_l5: 'Independent Teacher + Preply',
      f_l6: '500 Classroom English Phrases',
      f_r3: 'Free Classroom English Test',
      f_r4: '9-Course Interactive Explorer',
      f_r5: 'Huroof Interactive Whiteboard',
      f_ebook: '📚 Interactive Islamic Studies Book (PDF)',
      f_r6: 'Live Free Weekly Seminars',
      f_wa: 'Academy WhatsApp: 01004566441',
      f_mail: 'Email: huroofacademy2024@gmail.com',
      f_fb: 'Official Academy Facebook Page',
      priv_link: 'Privacy Policy',
      terms_link: 'Terms of Use',
      muj_btn: 'Mujeeb',
      muj_title: '🤖 Mujeeb — Huroof Assistant',
      muj_sub: 'Instant answers about our Diploma',
      muj_welcome: 'Welcome to Huroof International Academy! Choose a quick question below for an instant answer.',
      muj_q1: 'What is the Diploma?',
      muj_q2: 'Duration & Format',
      muj_q3: 'Certificate & TTU',
      muj_q4: 'Fees & Installments',
      muj_q5: 'How to Enroll?',
      priv_title: 'Privacy Policy — Huroof International Academy',
      priv_body: 'Huroof International Academy respects the privacy of all trainees and visitors. Registration details (name, email, phone number) are used exclusively to issue activation codes, coordinate practice circles, and prepare certificates accredited by Al-Azhar University (TTU), and are never shared with third parties.',
      terms_title: 'Terms of Use — Huroof International Academy',
      terms_body: 'All lectures, interactive books, and Comprehensive Diploma resources are strictly for personal subscriber use and may not be redistributed or resold. Islamic and professional etiquette applies across our separated male and female practice communities.'
    }
  };

  // Goal Recommendations Data
  const GOALS = {
    1: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: البرنامج الشامل المتكامل (4 مسارات)',
        summary: 'بما أنك تبدأ من الصفر أو تسعى لتأسيس علمي وعملي راسخ، فإن «البرنامج الشامل» بنظام العمود (84 يومًا) هو الأنسب لك؛ حيث يدمج التأسيس الرقمي، ومنهج القاعدة التأسيسية، والمعايشة العملية، ومسار المعلم المستقل.',
        modules: ['1️⃣ المعلم الرقمي المحترف', '2️⃣ القاعدة التأسيسية لحروف', '3️⃣ التدريب العملي (26 حصة)', '4️⃣ المعلم المستقل'],
        quote: '«التدرج المنضبط مع التطبيق الميداني هو أقصر طريق لتحويل الشغف إلى احتراف تعليمي عالمي.» — د. بهاء الدين محمد المتولي',
        cta: 'تفاصيل البرنامج الشامل ←',
        href: 'programs.html#comprehensive'
      },
      en: {
        title: '🎯 Best-Fit Track: The Comprehensive 4-Stage Program',
        summary: 'Since you are starting from scratch or seeking a solid academic and practical foundation, the Comprehensive Program (84-Day Pillar System) gives you all four sequential stages in one unified roadmap.',
        modules: ['1️⃣ Digital Teacher', '2️⃣ Foundation Qaida', '3️⃣ Practical Immersion (26 Sessions)', '4️⃣ Independent Teacher'],
        quote: '"Structured progression paired with real teaching immersion is the fastest bridge from passion to global mastery." — Dr. Bahaa El-Metwally',
        cta: 'View Comprehensive Program →',
        href: 'programs.html#comprehensive'
      }
    },
    2: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: دورة المعلم الرقمي المحترف',
        summary: 'تركز هذه الدورة في 6 محاضرات مكثفة على فقه التعليم عن بُعد، وسيكولوجية الطالب غير الناطق بالعربية وولي الأمر، وإدارة أدوات Zoom والسبورة الذكية وبرامج العرض التفاعلي.',
        modules: ['إدارة الحصة الافتراضية', 'أدوات Zoom والسبورة الذكية', 'نفسية الطالب الأجنبي', 'ضبط الوقت والتحفيز'],
        quote: '«المعلم الرقمي لا ينقل المادة فحسب، بل يصنع بيئة تفاعلية تتجاوز حاجز الشاشة.» — د. بهاء الدين المتولي',
        cta: 'استعرض مسار المعلم الرقمي ←',
        href: 'programs.html#digital'
      },
      en: {
        title: '🎯 Best-Fit Track: Professional Digital Teacher',
        summary: 'Across 6 focused lectures, this course builds complete mastery of virtual classrooms, cross-cultural learner psychology, and interactive Zoom/whiteboard execution.',
        modules: ['Virtual Classroom Control', 'Zoom & Smart Board Tools', 'International Student Psychology', 'Engagement & Time Control'],
        quote: '"A digital teacher does not merely transmit content—they create presence across the screen." — Dr. Bahaa El-Metwally',
        cta: 'Explore Digital Teacher →',
        href: 'programs.html#digital'
      }
    },
    3: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: إعداد معلم القاعدة التأسيسية',
        summary: 'مسار تخصصي من 20 محاضرة تطبيقية مع كتاب أكاديمية حروف المؤلَّف و20 اختبارًا تقييميًا، لتدريس الحروف والحركات والمدود والتنوين والسكون والشدة حتى قراءة المصحف بطلاقة.',
        modules: ['20 محاضرة تطبيقية', 'كتاب القاعدة التأسيسية PDF', '20 اختبارًا تفاعليًا', 'فنون التصحيح بدون إحباط'],
        quote: '«إتقان التأسيس الصوتي والبصري يختصر على الطالب الأجنبي شهورًا من التعثر في التلاوة.» — د. بهاء الدين المتولي',
        cta: 'تفاصيل القاعدة التأسيسية ←',
        href: 'programs.html#qaida'
      },
      en: {
        title: '🎯 Best-Fit Track: Foundation Qaida Instructor',
        summary: 'A specialized 20-lecture track accompanied by Huroof’s authored textbook and 20 quizzes, covering Arabic letters, articulation, diacritics, and fluent Quran reading.',
        modules: ['20 Applied Lectures', 'Authored Textbook PDF', '20 Assessment Quizzes', 'Gentle Error Correction'],
        quote: '"Sound phonetic and visual grounding saves non-native learners months of reading struggle." — Dr. Bahaa El-Metwally',
        cta: 'Explore Foundation Qaida →',
        href: 'programs.html#qaida'
      }
    },
    4: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: برنامج التدريب العملي والمعايشة (60 محطة)',
        summary: 'بيئة تطبيقية آمنة ومفصولة (للرجال والسيدات) تكسر رهبة التدريس عبر 26 حصة معايشة، و20 برومبت بالذكاء الاصطناعي لتبادل الأدوار والتغذية الراجعة.',
        modules: ['26 جلسة معايشة فعلية', '20 برومبت ذكاء اصطناعي', 'مجتمعات مفصولة ومنضبطة', 'تغذية راجعة بعد كل جلسة'],
        quote: '«ساعة تطبيق عملي واحدة تعادل عشر ساعات من الاستماع النظري المجرد.» — د. بهاء الدين المتولي',
        cta: 'استكشف التدريب العملي ←',
        href: 'programs.html#practical'
      },
      en: {
        title: '🎯 Best-Fit Track: Practical Training & Immersion (60 Stops)',
        summary: 'Safe gender-separated practice communities eliminating camera anxiety through 26 live immersions and 20 AI roleplay prompts with structured feedback.',
        modules: ['26 Live Immersions', '20 AI Practice Prompts', 'Separated Communities', 'Feedback After Each Session'],
        quote: '"One hour of authentic practice outweighs ten hours of passive theory." — Dr. Bahaa El-Metwally',
        cta: 'Explore Practical Training →',
        href: 'programs.html#practical'
      }
    },
    5: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: مسار المعلم المستقل',
        summary: '6 محاضرات مركّزة لبناء حضورك المهني الدولي، واجتياز مقابلات الأكاديميات والديمو سيشن، وإدارة التسعير والتحصيل المالي الدولي واستقطاب طلابك المباشرين.',
        modules: ['اجتياز المقابلات والديمو', 'بناء الهوية المهنية', 'إدارة الدفع الدولي', 'استراتيجيات استقطاب الطلاب'],
        quote: '«المعلم المستقل يجمع بين رسالية التعليم واحترافية التخطيط الإداري والتقني.» — د. بهاء الدين المتولي',
        cta: 'تفاصيل المعلم المستقل ←',
        href: 'programs.html#independent'
      },
      en: {
        title: '🎯 Best-Fit Track: The Independent Teacher',
        summary: '6 strategic lectures focused on passing academy interviews and demo sessions, international payment setups, personal branding, and attracting private students.',
        modules: ['Interview & Demo Mastery', 'Professional Branding', 'Global Payment Tools', 'Student Acquisition'],
        quote: '"An independent teacher blends educational mission with clear professional strategy." — Dr. Bahaa El-Metwally',
        cta: 'Explore Independent Track →',
        href: 'programs.html#independent'
      }
    },
    6: {
      ar: {
        title: '🎯 البرنامج الأنسب لك: كورس 500 جملة إنجليزية داخل الفصل + اختبار المستوى',
        summary: 'ابدأ فورًا باختبار تحديد المستوى المجاني (6 دقائق)، ثم امتلك بنكًا صوتيًا ونصيًا من 500 جملة إنجليزية صفية جاهزة للتوظيف المباشر مع الطالب وولي الأمر.',
        modules: ['500 جملة صوتية ونصية', 'لغة الترحيب والضبط', 'مصطلحات التجويد والتصحيح', 'اختبار مستوى مجاني'],
        quote: '«لا تحتاج إلى إنجليزية أكاديمية معقدة، بل إلى لغة صفية دقيقة وودودة.» — د. بهاء الدين المتولي',
        cta: 'ابدأ اختبار المستوى المجاني ←',
        href: 'placement-test.html'
      },
      en: {
        title: '🎯 Best-Fit Track: 500 Classroom English Sentences + Level Test',
        summary: 'Start right now with the free 6-minute Placement Test, then master 500 practical audio-supported English classroom phrases for seamless lesson flow.',
        modules: ['500 Audio & Text Phrases', 'Warm-Up & Lesson Flow', 'Tajweed Correction Terms', 'Free 6-Min Level Test'],
        quote: '"You do not need complex academic English—you need warm, accurate classroom language." — Dr. Bahaa El-Metwally',
        cta: 'Take Free Level Test →',
        href: 'placement-test.html'
      }
    }
  };

  function getLang() {
    return localStorage.getItem(STORAGE_LANG) || 'ar';
  }

  function applyLanguage(lang) {
    const safeLang = lang === 'en' ? 'en' : 'ar';
    localStorage.setItem(STORAGE_LANG, safeLang);
    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';

    const dict = I18N[safeLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update bilingual goal recommendation if visible
    const activeGoalId = document.getElementById('goalResult')?.getAttribute('data-goal-id');
    if (activeGoalId) {
      renderGoalResult(activeGoalId);
    }

    // Fill the accreditation wording from its single source (site-config.js)
    applyAccreditation(safeLang);

    // Subpages: page-level translation dictionary
    if (window.PAGE_I18N && typeof window.PAGE_I18N.apply === 'function') {
      window.PAGE_I18N.apply(safeLang);
    }

    // Reposition compass nodes cleanly for RTL/LTR
    positionWheelNodes();
  }

  // ===== الشهادة والاعتماد: المصدر الوحيد للصيغة هو site-config.js =====
  function accreditationText(lang) {
    const cfg = window.HUROOF_CONFIG && window.HUROOF_CONFIG.accreditation;
    if (!cfg) return '';
    return lang === 'en' ? cfg.en : cfg.ar;
  }

  function applyAccreditation(lang) {
    const phrase = accreditationText(lang);
    if (!phrase) return;
    document.querySelectorAll('[data-accred]').forEach((el) => { el.textContent = phrase; });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (el.innerHTML.indexOf('{{ACCREDITATION}}') !== -1) {
        el.innerHTML = el.innerHTML.split('{{ACCREDITATION}}').join(phrase);
      }
    });
  }

  function applyTheme(theme) {
    const safeTheme = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem(STORAGE_THEME, safeTheme);
    document.documentElement.setAttribute('data-theme', safeTheme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = safeTheme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', safeTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  function positionWheelNodes() {
    const orbit = document.querySelector('.wheel-orbit');
    if (!orbit) return;
    const nodes = orbit.querySelectorAll('.wheel-node');
    const total = nodes.length;
    const radiusPercent = 42; // % from center
    nodes.forEach((node, idx) => {
      const angleRad = ((idx * (360 / total)) - 90) * (Math.PI / 180);
      const x = 50 + radiusPercent * Math.cos(angleRad);
      const y = 50 + radiusPercent * Math.sin(angleRad);
      node.style.left = x + '%';
      node.style.top = y + '%';
    });
  }

  function renderGoalResult(id) {
    const grid = document.getElementById('goalsGrid');
    const resultBox = document.getElementById('goalResult');
    if (!grid || !resultBox || !GOALS[id]) return;

    const lang = getLang();
    const data = GOALS[id][lang];
    grid.style.display = 'none';
    resultBox.classList.add('active');
    resultBox.setAttribute('data-goal-id', id);

    document.getElementById('grTitle').textContent = data.title;
    document.getElementById('grSummary').textContent = data.summary;
    document.getElementById('grQuote').textContent = data.quote;

    const modulesEl = document.getElementById('grModules');
    modulesEl.innerHTML = data.modules.map((m) => `<span class="goal-module-pill">${m}</span>`).join('');

    const ctaEl = document.getElementById('grCta');
    ctaEl.textContent = data.cta;
    ctaEl.setAttribute('href', data.href);
  }

  window.selectGoal = function (id) {
    renderGoalResult(id);
  };

  window.resetGoals = function () {
    const grid = document.getElementById('goalsGrid');
    const resultBox = document.getElementById('goalResult');
    if (!grid || !resultBox) return;
    resultBox.classList.remove('active');
    resultBox.removeAttribute('data-goal-id');
    grid.style.display = '';
  };

  window.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme & language
    applyTheme(localStorage.getItem(STORAGE_THEME) || 'light');
    applyLanguage(getLang());
    positionWheelNodes();

    // Language toggle buttons
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(getLang() === 'ar' ? 'en' : 'ar');
      });
    });

    // Theme toggle buttons
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    if (menuBtn && mainNav) {
      menuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('mobile-open');
      });
    }

    // Dropdown toggles on mobile click
    document.querySelectorAll('.nav-item > .nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        const parent = link.parentElement;
        if (parent.querySelector('.dropdown-menu') && window.innerWidth <= 1020) {
          e.preventDefault();
          parent.classList.toggle('open');
        }
      });
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((el) => el.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });

    // Modal backdrop close
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove('open');
        }
      });
    });

    // Dismiss floating 24h trial bar
    const trialClose = document.getElementById('closeTrialFloat');
    const trialFloat = document.getElementById('floatTrial');
    if (trialClose && trialFloat) {
      trialClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        trialFloat.style.display = 'none';
      });
    }

    // PWA quick install feedback
    const pwaBtn = document.getElementById('pwaBtn');
    if (pwaBtn) {
      pwaBtn.addEventListener('click', () => {
        alert(getLang() === 'ar'
          ? 'لإضافة بوابة أكاديمية حروف الدولية كتطبيق على جهازك: افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية / Install App».'
          : 'To install Huroof International Academy as an app: open your browser menu and select "Install App / Add to Home Screen".');
      });
    }

    // Mujeeb Academy Assistant Logic
    const mujeebBtn = document.getElementById('mujeebBtn');
    const mujeebDrawer = document.getElementById('mujeebDrawer');
    const mujeebClose = document.getElementById('mujeebClose');
    const mujeebBody = document.getElementById('mujeebBody');

    const MUJEEB_ANSWERS = {
      diploma: {
        ar: 'الدبلومة الشاملة لمعلمي القرآن الكريم هي برنامج متكامل من 9 دورات (القرآن، نور البيان، الفواصل، التجويد بالإنجليزي، الألعاب التعليمية، العربية لغير الناطقين، إدارة الحصة بالإنجليزي، الدراسات الإسلامية بالإنجليزي، ورشة Canva وPreply) تؤهلك للتدريس أونلاين عالميًا.',
        en: 'Our Comprehensive Diploma combines 9 sequential courses (Quran, Noor al-Bayan, Fawasil, Tajweed in English, Educational Games, Arabic for Non-Natives, Class Management in English, Islamic Studies in English, and Canva/Preply workshops) to prepare you for global online teaching.'
      },
      duration: {
        ar: 'مدة الدبلومة من 2.5 إلى 3 شهور أونلاين بالكامل (100%)، مع محاضرات مسجلة في مجموعة الدفعة وتدريب عملي مكثف ومتابعة فردية.',
        en: 'The Comprehensive Diploma takes 2.5 to 3 months 100% online, featuring recorded cohort lectures, intensive practical training, and 1-on-1 follow-up.'
      },
      cert: {
        ar: 'تحصل على شهادة إتمام من أكاديمية حروف الدولية معتمدة من وحدة الترجمة والتدريب (TTU) – كلية اللغات والترجمة، جامعة الأزهر.',
        en: 'Graduates receive an academy completion certificate accredited by the Translation & Training Unit (TTU), Faculty of Languages and Translation, Al-Azhar University.'
      },
      fees: {
        ar: 'الرسوم تُحدَّد وقت التواصل حسب العرض الحالي، والدفع متاح عبر إنستاباي (InstaPay) وفودافون كاش (Vodafone Cash) مع إتاحة التقسيط.',
        en: 'Tuition is shared upon contact according to the active offer. Both InstaPay and Vodafone Cash are accepted, and installment plans are available.'
      },
      join: {
        ar: 'للاشتراك أو الاستفسار المباشر، راسلنا عبر واتساب على الرقم 01004566441 أو البريد huroofacademy2024@gmail.com.',
        en: 'To enroll or ask questions directly, message us on WhatsApp at 01004566441 or email huroofacademy2024@gmail.com.'
      }
    };

    if (window.HUROOF_CONFIG && window.HUROOF_CONFIG.accreditation) {
      MUJEEB_ANSWERS.cert.ar = window.HUROOF_CONFIG.accreditation.ar;
      MUJEEB_ANSWERS.cert.en = window.HUROOF_CONFIG.accreditation.en;
    }

    if (mujeebBtn && mujeebDrawer) {
      mujeebBtn.addEventListener('click', () => mujeebDrawer.classList.toggle('open'));
    }
    if (mujeebClose && mujeebDrawer) {
      mujeebClose.addEventListener('click', () => mujeebDrawer.classList.remove('open'));
    }
    document.querySelectorAll('[data-mujeeb-q]').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (!mujeebBody) return;
        const topic = chip.getAttribute('data-mujeeb-q');
        const lang = getLang();
        const uDiv = document.createElement('div');
        uDiv.className = 'mujeeb-msg user';
        uDiv.textContent = chip.textContent;
        mujeebBody.appendChild(uDiv);

        const bDiv = document.createElement('div');
        bDiv.className = 'mujeeb-msg bot';
        bDiv.textContent = (MUJEEB_ANSWERS[topic] && MUJEEB_ANSWERS[topic][lang]) || MUJEEB_ANSWERS.diploma[lang];
        mujeebBody.appendChild(bDiv);
        mujeebBody.scrollTop = mujeebBody.scrollHeight;
      });
    });
  });
})();
