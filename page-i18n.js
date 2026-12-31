/* ==========================================================================
   ترجمة الصفحات الفرعية (programs / placement-test / library)
   قاموس نصّي: كل نص عربي في الصفحة ← مقابله الإنجليزي.
   بيشتغل مع زر EN في الهيدر (app.js بينده PAGE_I18N.apply).
   ========================================================================== */
(function () {
  'use strict';

  var MAP = {
    /* ===== مشترك ===== */
    'أكاديمية حروف الدولية': 'Huroof International Academy',
    'الرئيسية': 'Home',
    'المكتبة والسبورة': 'Library & whiteboard',
    '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6',
    '💬 واتساب': '💬 WhatsApp',

    /* ===== index.html: النوافذ المنبثقة ===== */
    'أكاديمية حروف الدولية | تأهيل معلمي القرآن والعربية للناطقين بغيرها — د. بهاء الدين المتولي': 'Huroof International Academy | Qualifying Quran and Arabic teachers for non-Arabic speakers — Dr. Bahaa El-Metwally',
    'السيرة العلمية والمهنية — د. بهاء الدين محمد المتولي': 'Academic and professional profile — Dr. Bahaa El-Din Mohamed El-Metwally',
    'مؤسس ومدير أكاديمية حروف الدولية': 'Founder and director of Huroof International Academy',
    'الخبرة والتدريس:': 'Experience and teaching:',
    'معلم القرآن الكريم والتجويد للناطقين بغير العربية منذ عام 2011، ومؤسس أكاديمية حروف الدولية عام 2021.': 'A teacher of the Quran and tajweed for non-Arabic speakers since 2011, and founder of Huroof International Academy in 2021.',
    'الأسانيد القرآنية:': 'Quranic chains of transmission:',
    'حاصل على إجازة في روايتي شعبة وحفص، ومتخصص في ضبط المخارج والصفات وتبسيط أحكام التجويد بالإنجليزية.': "Holds an ijazah in the Shu'bah and Hafs narrations, specialising in articulation points, letter qualities and simplifying tajweed rules in English.",
    'الاعتماد الأكاديمي:': 'Academic accreditation:',
    'تقدّم الأكاديمية شهادات إتمام معتمدة من': 'The academy issues completion certificates accredited by',
    'وحدة الترجمة والتدريب (TTU) – كلية اللغات والترجمة، جامعة الأزهر': 'the Translation & Training Unit (TTU), Faculty of Languages and Translation, Al-Azhar University',
    'البرامج والمنهجية:': 'Programs and methodology:',
    'مصمم «الدبلومة الشاملة لمعلمي القرآن الكريم» (8 دورات متكاملة في 2.5–3 شهور) التي تجمع بين القرآن والتجويد ونور البيان والعربية والدراسات الإسلامية والألعاب التفاعلية وورش Canva وPreply.': 'Designer of the Comprehensive Diploma for Quran teachers (8 integrated courses in 2.5–3 months) combining Quran, tajweed, Noor al-Bayan, Arabic, Islamic studies, interactive games and Canva/Preply workshops.',
    'الرسالة:': 'Mission:',
    '«المعلم المتمكّن هو اللي بيوصل العلم بأسلوب يخلّي الطالب يحب الحصة ويستناها.»': '"A capable teacher delivers knowledge in a way that makes the student love the lesson and look forward to it."',
    '✍️ إضافة رأيك وتجربتك (للمشتركين فقط)': '✍️ Add your review and experience (subscribers only)',
    'تُمنح عضوية مجانية لمدة أسبوع إضافي في مجتمع المعايشة التفاعلي عند مشاركة تجربتك الصادقة.': 'A free extra week in the interactive immersion community is granted when you share your honest experience.',
    'البريد الإلكتروني المسجّل': 'Registered email',
    'كود التفعيل الموحد': 'Unified activation code',
    'الاسم الظاهر في الشهادة': 'Name as it appears on the certificate',
    'البرنامج التدريبي': 'Training program',
    'البرنامج الشامل (4 مسارات)': 'The comprehensive program (4 stages)',
    'المعلم الرقمي المحترف': 'The Professional Digital Teacher',
    'إعداد معلم القاعدة التأسيسية': 'Foundation Qaida Teacher Training',
    'التدريب العملي والمعايشة': 'Practical Training & Immersion',
    'المعلم المستقل': 'The Independent Teacher',
    'كورس 500 جملة إنجليزية': '500 English sentences course',
    'قسم مجتمع المعايشة': 'Immersion community section',
    'مجتمع المعلمين (رجال)': "Men's community",
    'مجتمع المعلمات (سيدات)': "Women's community",
    'تجربتك ورأيك في التدريب': 'Your experience and feedback',
    'اكتب أثر البرنامج التدريبي في مستواك المهني...': 'Write how the program changed your professional level...',
    'أ. أحمد محمود — مصر': 'Ahmed Mahmoud — Egypt',
    'إرسال الشهادة ونشرها ←': 'Submit and publish →',
    '🧭 بوابات أكاديمية حروف الدولية': '🧭 Huroof International Academy portals',
    '🎓 البرامج التدريبية': '🎓 Training programs',
    '🎯 اختبار المستوى': '🎯 Level test',
    '✏️ السبورة التفاعلية': '✏️ Interactive whiteboard',
    '📚 الدورات الثماني': '📚 The eight courses',
    '🎙️ اللقاءات المجانية': '🎙️ Free live sessions',
    '📚 كتاب الدراسات الإسلامية PDF': '📚 Islamic Studies book (PDF)',
    'التنقل الرئيسي': 'Main navigation',
    'البوصلة التفاعلية لبوابات أكاديمية حروف': 'The interactive compass of Huroof Academy portals',
    'القائمة': 'Menu',
    'تبديل المظهر': 'Toggle theme',
    'تثبيت التطبيق': 'Install the app',
    'شعار أكاديمية حروف الدولية': 'Huroof International Academy logo',
    'شعار حروف': 'Huroof logo',
    'الدكتور بهاء الدين محمد المتولي': 'Dr. Bahaa El-Din Mohamed El-Metwally',
    'مساعد مجيب': 'Mujeeb assistant',

    /* ===== programs.html ===== */
    'كتالوج البرامج': 'Programs catalogue',
    'كتالوج البرامج التدريبية | أكاديمية حروف الدولية': 'Programs Catalogue | Huroof International Academy',
    'كتالوج البرامج التدريبية وأنظمة الدراسة · بإشراف د. بهاء الدين محمد المتولي': 'Programs and study systems catalogue · supervised by Dr. Bahaa El-Din Mohamed El-Metwally',
    'البرامج التدريبية في أكاديمية حروف الدولية': 'Training programs at Huroof International Academy',
    'قارن بين المسار الشامل المتكامل والدورات الفردية، واختر بين «نظام العمود» المنضبط (84 يومًا) أو «النظام الحر» المرن.': 'Compare the full integrated track with the individual courses, and choose the structured Pillar System (84 days) or the flexible Open System.',
    'المسار الكامل · 4 دورات + 26 حصة معايشة + شهادة معتمدة': 'Full track · 4 courses + 26 immersion sessions + accredited certificate',
    'البرنامج الشامل لتأهيل معلمي القرآن الكريم واللغة العربية للناطقين بغيرها': 'The comprehensive program for qualifying Quran and Arabic teachers for non-native speakers',
    'يشمل المسارات الأربعة كاملة، والكتاب المطبوع بصيغة PDF، و20 اختبارًا تقييميًا، ومجتمع المعايشة المفصول للرجال والسيدات، ولقاءات المتابعة الأسبوعية.': 'Includes all four stages, the printed book as a PDF, 20 assessment quizzes, gender-separated immersion groups, and weekly follow-up meetings.',
    '⚖️ قارن أنظمة الدراسة': '⚖️ Compare study systems',
    'استفسر وسجّل عبر واتساب': 'Ask and enrol on WhatsApp',
    '⚖️ مقارنة بين أنظمة الدراسة في الأكاديمية': "⚖️ Comparing the academy's study systems",
    'وجه المقارنة': 'Aspect',
    'نظام العمود التفاعلي (84 يومًا)': 'The interactive Pillar System (84 days)',
    'النظام الحر المرن': 'The flexible open system',
    'جدول الدراسة': 'Study schedule',
    'خطة يومية منضبطة ومتابعة أسبوعية لمدة 12 أسبوعًا': 'A steady daily plan with weekly follow-up for 12 weeks',
    'تفتح جميع المحاضرات فورًا وتدرس وفق وقتك الشخصي': 'All lectures open immediately, and you study at your own pace',
    'التدريب العملي': 'Practical training',
    'ضمن مجموعات المعايشة المفصولة و26 معايشة مجدولة': 'Within gender-separated immersion groups and 26 scheduled sessions',
    'تطبيق مرن مع برومبتات الذكاء الاصطناعي والمهام الذاتية': 'Flexible practice with AI prompts and self-paced tasks',
    'مناسب لمن؟': 'Who is it for?',
    'من يبحث عن الالتزام الجماعي وكسر التسويف تمامًا': 'Anyone who wants group commitment and to end procrastination',
    'الموظفين وأصحاب الجداول المتقلبة أو المعلمين ذوي الخبرة': 'Employees, people with shifting schedules, or experienced teachers',
    'المرحلة ١ · 6 محاضرات': 'Stage 1 · 6 lectures',
    'المرحلة ٢ · 20 محاضرة + كتاب': 'Stage 2 · 20 lectures + book',
    'المرحلة ٣ · 26 حصة / 60 محطة': 'Stage 3 · 26 sessions / 60 stops',
    'المرحلة ٤ · 6 محاضرات': 'Stage 4 · 6 lectures',
    '1. المعلم الرقمي المحترف': '1. The Professional Digital Teacher',
    '2. إعداد معلم القاعدة التأسيسية': '2. Foundation Qaida Teacher Training',
    '3. التدريب العملي والمعايشة': '3. Practical Training & Immersion',
    '4. المعلم المستقل': '4. The Independent Teacher',
    'تغطي فقه التعليم عن بُعد، وضبط الكاميرا والصوت والإضاءة، واستخدام Zoom والسبورة التفاعلية، وفهم نفسية الطالب الأجنبي (أطفالاً وكبارًا).': 'Covers the practice of online teaching, camera, sound and lighting setup, using Zoom and the interactive whiteboard, and understanding non-Arab learners (children and adults).',
    'شرح عملي مفصل لمنهج القاعدة التأسيسية من الحروف المفردة حتى قراءة الآيات القرآنية الكاملة، مع استراتيجيات التصحيح اللطيف و20 اختبارًا.': 'A detailed practical walkthrough of the Foundation Qaida method, from single letters to reading full Quranic verses, with gentle correction strategies and 20 quizzes.',
    '26 جلسة معايشة عملية، و20 برومبت بالذكاء الاصطناعي للتدريب الفردي، في بيئة مفصولة للرجال والسيدات.': '26 hands-on immersion sessions and 20 AI prompts for individual practice, in gender-separated groups.',
    'بناء السيرة الذاتية الاحترافية، واجتياز مقابلات الأكاديميات والديمو سيشن، والتسعير والتحصيل المالي الدولي واستقطاب الطلاب المباشرين.': 'Building a professional CV, passing academy interviews and demo sessions, international pricing and payments, and attracting private students.',
    'سجّل في هذه الدورة ←': 'Enrol in this course →',
    'كورس مستقل · الإنجليزية الصفية': 'Standalone course · Classroom English',
    '500 جملة إنجليزية يحتاج إليها كل معلم داخل الفصل': '500 English sentences every teacher needs in class',
    'مقسمة إلى 10 محاور: الترحيب، ضبط السلوك، شرح الحروف والتجويد، تصحيح الأخطاء بتشجيع، إنهاء الحصة، والتواصل مع ولي الأمر.': 'Split into 10 areas: welcoming, behaviour, explaining letters and tajweed, encouraging correction, closing the lesson, and talking to parents.',
    'اختبر مستواك أولاً': 'Test your level first',
    'اشترك في الكورس ←': 'Join the course →',
    'مستكشف الدبلومة التفاعلي · متابعة تقدمك': 'Interactive diploma explorer · track your progress',
    'الدورات الثماني المتسلسلة في الدبلومة الشاملة (': 'The eight sequential courses of the Comprehensive Diploma (',
    'الدورات التسع المتسلسلة في الدبلومة الشاملة (': 'The eight sequential courses of the Comprehensive Diploma (',
    'عرض كل الدورات دفعة واحدة': 'Show all courses at once',
    'العودة للفتح التدريجي': 'Back to step-by-step unlock',
    '✓ أتممت القراءة — افتح التالية': '✓ Finished — open the next',
    'تُفتح بعد إتمام قراءة الدورة السابقة': 'Opens after you finish the previous course',
    'دورة القرآن الكريم': 'The Holy Quran course',
    'دورة نور البيان كاملة': 'Complete Noor al-Bayan',
    'دورة التجويد بالإنجليزي كاملة': 'Complete Tajweed in English',
    'تصميم الألعاب التعليمية التفاعلية': 'Designing interactive educational games',
    'اللغة العربية للناطقين بغيرها': 'Arabic for non-native speakers',
    'إدارة الحصة بالإنجليزي': 'Class Management in English',
    'الدراسات الإسلامية بالإنجليزي': 'Islamic Studies in English',
    'ورشة تصميم احترافي (Canva) + Preply': 'Canva design workshop + Preply',
    'إتقان التلاوة، وضبط المخارج والصفات، وخطط الحفظ والمراجعة.': 'Mastering recitation, articulation points and qualities, with memorisation and revision plans.',
    'منهج نور البيان مرتبًا من الحرف الأول حتى التمكين في القراءة.': 'The Noor al-Bayan method in order, from the first letter to confident reading.',
    'أحكام النون والميم والمدود والمخارج والصفات وتصحيح التلاوة.': 'The rules of noon, meem and elongation, articulation points and qualities, and correcting recitation.',
    'ربط المفردات القرآنية والعربية بألعاب ممتعة للأطفال.': 'Linking Quranic and Arabic vocabulary to fun games for children.',
    'تدريس المهارات الأربع وبناء خطط الدروس للمستويات المختلفة.': 'Teaching the four skills and building lesson plans for different levels.',
    'إدارة الحصة على Zoom والسبورة والتواصل الاحترافي مع ولي الأمر.': 'Running the lesson on Zoom and the whiteboard, and professional communication with parents.',
    'العقيدة والفقه والسيرة بأسلوب مبسط مع أنشطة صفية.': 'Aqeedah, fiqh and seerah in simple language with classroom activities.',
    'تصميم المواد التعليمية والإنفوجرافيك والانطلاق على Preply.': 'Designing teaching materials and infographics, and launching on Preply.',
    '🗣️ معاينة تفاعلية · 500 جملة إنجليزية داخل الفصل': '🗣️ Interactive preview · 500 classroom English sentences',
    'تدرّب على نطق العبارات الصفية الأساسية الآن': 'Practise the core classroom phrases now',
    'الكل': 'All',
    'الترحيب والبدء': 'Welcome & opening',
    'التجويد والتصحيح': 'Tajweed & correction',
    'التواصل مع ولي الأمر': 'Talking to parents',
    '🔊 استمع للنطق': '🔊 Hear the pronunciation',
    '← العودة للرئيسية': '← Back to home',
    '© 2026 أكاديمية حروف الدولية — بإدارة د. بهاء الدين محمد المتولي.': '© 2026 Huroof International Academy — led by Dr. Bahaa El-Din Mohamed El-Metwally.',

    /* ===== placement-test.html ===== */
    'اختبار المستوى': 'Level test',
    'اختبار تحديد المستوى في الإنجليزية الصفية | أكاديمية حروف الدولية': 'Classroom English Placement Test | Huroof International Academy',
    'اختبار تحديد المستوى في الإنجليزية الصفّية': 'Classroom English Placement Test',
    '🎯 أداة تقييم مجانية · 6 دقائق · نتيجة فورية': '🎯 Free assessment · 6 minutes · instant result',
    'قيّم قدرتك على إدارة الحصة القرآنية والعربية باللغة الإنجليزية واحصل على توصية مخصصة من أكاديمية حروف الدولية.': 'Assess how well you can run a Quran and Arabic lesson in English, and get a personal recommendation from Huroof International Academy.',
    'السابق': 'Back',
    'التالي ←': 'Next →',
    'عرض النتيجة ✓': 'Show my result ✓',
    'النتيجة الفورية لاختبارك': 'Your instant result',
    'استكشف كورس 500 جملة إنجليزية ←': 'Explore the 500-sentence course →',
    '💬 استفسر عن المسار الأنسب': '💬 Ask about the right track',
    'إعادة الاختبار': 'Retake the test',
    'البرامج التدريبية': 'Training programs',
    'كيف تبدأ الحصة بسؤال الطالب الأجنبي بلطف عن استعداده للبدء؟': 'How do you gently ask a non-Arab student whether they are ready to start?',
    'عندما يخطئ الطالب في نطق حرف «ع»، أي عبارة أكثر تشجيعًا ودقة؟': 'The student mispronounces the letter ʿayn. Which phrase is most encouraging and accurate?',
    'ما المصطلح الإنجليزي الأدق لـ «المد» في التجويد؟': 'What is the most accurate English term for madd in tajweed?',
    'كيف تطلب من الطالب ترديد الآية خلفك ثلاث مرات؟': 'How do you ask the student to repeat the verse after you three times?',
    'أثناء انقطاع الصوت لدى الطالب على Zoom، ماذا تقول له؟': "The student's audio drops on Zoom. What do you say?",
    'كيف تشرح للطالب علامة «الشدة» ببساطة؟': 'How do you explain the shaddah mark simply?',
    'ما العبارة الأنسب لتكليف الطالب بواجب منزلي لولي الأمر؟': 'Which phrase best sets homework for the student and parent?',
    'كيف تختم الحصة بأسلوب مهني ودافئ؟': 'How do you close the lesson warmly and professionally?',
    'المستوى المتقدم (Ready for Global Demo Sessions)': 'Advanced (ready for global demo sessions)',
    'المستوى المتوسط (B1 — يحتاج صقل العبارات الصفية)': 'Intermediate (B1 — classroom phrasing needs polish)',
    'المستوى التأسيسي (A1–A2 — البداية الصحيحة)': 'Foundation level (A1–A2 — the right start)',
    'أداؤك ممتاز في الإنجليزية الصفية! ننصحك بمسار «التدريب العملي والمعايشة» للانطلاق الفوري.': 'Excellent classroom English! We recommend the Practical Training & Immersion track to start right away.',
    'لديك أساس جيد جدًا؛ انضم لكورس «500 جملة إنجليزية داخل الفصل» مع البرنامج الشامل لتكتسب طلاقة كاملة أمام ولي الأمر.': 'You have a very good base; join the 500 classroom English sentences course alongside the comprehensive program to speak fluently in front of parents.',
    'لا تقلق أبدًا! هذا هو التوقيت المثالي للبدء بكورس «500 جملة إنجليزية داخل الفصل» إلى جانب دورة «المعلم الرقمي المحترف» لبناء ثقتك خطوة بخطوة.': 'No worries at all! This is the perfect time to start the 500 classroom English sentences course alongside the Professional Digital Teacher course and build your confidence step by step.',

    /* ===== library.html ===== */
    'المكتبة العلمية والسبورة الذكية واللقاءات | أكاديمية حروف الدولية': 'Library, Smart Whiteboard & Live Sessions | Huroof International Academy',
    '📖 بوابات المعرفة والأدوات التفاعلية المجانية': '📖 Free knowledge portals and interactive tools',
    'المكتبة العلمية والسبورة الذكية واللقاءات': 'The library, the smart whiteboard and the live sessions',
    'أدوات تدريس فورية صممتها أكاديمية حروف الدولية بإشراف د. بهاء الدين المتولي لخدمة معلمي القرآن والعربية.': "Instant teaching tools built by Huroof International Academy under Dr. Bahaa El-Metwally's supervision for Quran and Arabic teachers.",
    'السبورة التفاعلية ↗': 'Interactive whiteboard ↗',
    'الكتاب التفاعلي PDF': 'Interactive book (PDF)',
    'اللقاءات المجانية': 'Free live sessions',
    '✏️ سبورة أكاديمية حروف التفاعلية الرسمية': '✏️ The official Huroof Academy interactive whiteboard',
    'السبورة الذكية لحصص القرآن الكريم والقاعدة التأسيسية': 'The smart whiteboard for Quran and Foundation Qaida lessons',
    'افتح سبورة أكاديمية حروف التفاعلية مباشرة على منصة Muse AI للكتابة الحية، وشرح الحروف والمخارج، ومشاركة الشاشة مع طلابك.': 'Open the Huroof Academy interactive whiteboard directly on Muse AI to write live, explain letters and articulation points, and share your screen with your students.',
    '✏️ فتح السبورة التفاعلية الآن ↗': '✏️ Open the interactive whiteboard now ↗',
    '🔤 بطاقات المخارج التفاعلية (اضغط على الحرف لعرض مخرجه)': '🔤 Interactive articulation cards (tap a letter to see where it is pronounced from)',
    'اختر حرفًا لعرض التوجيه الصوتي للطالب الأجنبي...': 'Pick a letter to see the pronunciation guidance for a non-Arab student...',
    '📚 الكتاب الإلكتروني التفاعلي · PDF': '📚 The interactive e-book · PDF',
    'كتاب الدراسات الإسلامية التفاعلي (Islamic Studies Interactive Book)': 'Islamic Studies Interactive Book',
    'مقرر أكاديمية حروف الدولية التفاعلي لتدريس العقيدة والفقه والسيرة والأخلاق باللغة الإنجليزية للناشئة وغير الناطقين بالعربية.': "The academy's interactive course for teaching aqeedah, fiqh, seerah and akhlaq in English to young learners and non-Arabic speakers.",
    '📖 تصفّح الكتاب هنا': '📖 Read the book here',
    '↗ فتح في نافذة جديدة': '↗ Open in a new tab',
    '⬇️ تحميل PDF': '⬇️ Download the PDF',
    '🎙️ اللقاءات المجانية المباشرة': '🎙️ Free live sessions',
    'لقاءات مجانية مباشرة تُعلن مواعيدها أولًا بأول': 'Free live sessions, with dates announced as they are set',
    'جلسات مفتوحة على Zoom لمناقشة مهارات الديمو سيشن، وإدارة الطالب المشاغب، وتصحيح التلاوة دون إحباط.': 'Open Zoom sessions on demo-session skills, managing a restless student, and correcting recitation without discouraging anyone.',
    'اسأل عن أقرب لقاء ←': 'Ask about the next session →',
    'كتاب الدراسات الإسلامية التفاعلي': 'Islamic Studies interactive book',
    '🔼 إخفاء العارض المدمج': '🔼 Hide the built-in reader'
  };

  var RX = [
    [/^السؤال (\d+) من (\d+)$/, 'Question $1 of $2'],
    [/^النتيجة: (\d+) من (\d+) \((\d+)%\)$/, 'Score: $1 of $2 ($3%)'],
    [/^الدورة 0(\d+) (🔓|🔒)$/, 'Course 0$1 $2'],
    [/^الدورة 0(\d+)$/, 'Course 0$1']
  ];

  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 0 };
  var textStore = new WeakMap();
  var attrStore = new WeakMap();
  var cur = 'ar';
  var busy = false;

  function translateText(t) {
    if (Object.prototype.hasOwnProperty.call(MAP, t)) return MAP[t];
    for (var i = 0; i < RX.length; i++) {
      if (RX[i][0].test(t)) return t.replace(RX[i][0], RX[i][1]);
    }
    return null;
  }

  function walk(lang) {
    if (!document.body) return;
    busy = true;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || SKIP[parent.tagName]) continue;
      var raw = node.nodeValue;
      var t = raw.trim();
      if (!t) continue;
      var rec = textStore.get(node);
      if (lang === 'en') {
        if (rec) continue;
        var en = translateText(t);
        if (en !== null) {
          textStore.set(node, raw);
          node.nodeValue = raw.replace(t, en);
        }
      } else if (rec) {
        node.nodeValue = rec;
        textStore.delete(node);
      }
    }

    Array.prototype.forEach.call(document.querySelectorAll('[placeholder],[title],[aria-label],[alt]'), function (el) {
      var store = attrStore.get(el) || {};
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        var t = v.trim();
        if (lang === 'en') {
          if (store[a]) return;
          var en = translateText(t);
          if (en !== null) { store[a] = v; el.setAttribute(a, en); }
        } else if (store[a]) {
          el.setAttribute(a, store[a]);
          delete store[a];
        }
      });
      attrStore.set(el, store);
    });

    if (document.title) {
      if (lang === 'en') {
        if (!walk.titleAr && /[\u0600-\u06FF]/.test(document.title)) walk.titleAr = document.title;
        var tt = translateText(document.title.trim());
        if (tt) document.title = tt;
      } else if (walk.titleAr) {
        document.title = walk.titleAr;
        walk.titleAr = null;
      }
    }
    busy = false;
  }

  function apply(lang) {
    cur = lang === 'en' ? 'en' : 'ar';
    walk(cur);
  }

  window.PAGE_I18N = { apply: apply, map: MAP };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(cur); });
  } else {
    apply(cur);
  }

  // أي محتوى بيتولّد بالجافاسكريبت بعد كده (اختبار المستوى، كروت الدورات) بيتترجم فورًا
  var pending = null;
  document.addEventListener('DOMContentLoaded', function () {
    var obs = new MutationObserver(function () {
      if (busy || cur !== 'en') return;
      if (pending) return;
      pending = setTimeout(function () { pending = null; walk('en'); }, 30);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
