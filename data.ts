import { InteractionData, InteractionType, InteractionSeverity } from './types';

// قاعدة بيانات التداخالت الدوائية - مرتبة أبجدياً
export const DRUG_INTERACTIONS: InteractionData[] = [
  // ================= A =================
  {
    id: 'acebutolol-ccb',
    drugA: 'Acebutolol',
    drugB: 'Calcium Channel Blockers',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تأثير تآزري على القلب.',
    effect: 'انخفاض ضغط الدم وبطء القلب.',
    management: 'مراقبة العلامات الحيوية.'
  },
  {
    id: 'ace-inhibitors-nsaids',
    drugA: 'ACE Inhibitors (e.g., Captopril, Enalapril)',
    drugB: 'NSAIDs (e.g., Ibuprofen, Voltaren)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'المسكنات تقلل البروستاجلاندين الموسع للأوعية الكلوية، مما يعاكس عمل دواء الضغط.',
    effect: 'خطر الفشل الكلوي الحاد، ارتفاع البوتاسيوم، وتقليل فاعلية دواء الضغط.',
    management: 'تجنب الاستخدام المزمن للمسكنات، ومراقبة وظائف الكلى وضغط الدم.'
  },
  {
    id: 'allopurinol-amoxicillin',
    drugA: 'Allopurinol',
    drugB: 'Amoxicillin / Ampicillin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'آلية غير معروفة تماماً.',
    effect: 'زيادة احتمالية حدوث طفح جلدي (Skin Rash).',
    management: 'تجنب الجمع إذا أمكن، أو مراقبة ظهور الطفح الجلدي.'
  },
  {
    id: 'aluminum-hydroxide-levofloxacin',
    drugA: 'Aluminum Hydroxide (Antacids)',
    drugB: 'Levofloxacin / Ciprofloxacin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تشكيل معقدات غير قابلة للامتصاص (Chelation).',
    effect: 'تقليل امتصاص المضاد الحيوي وفعاليته.',
    management: 'الفصل بين الجرعات بساعتين على الأقل.'
  },
  {
    id: 'amaryl-aspirin',
    drugA: 'Amaryl (Glimepiride)',
    drugB: 'Aspirin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'إزاحة الجليميبيريد من ارتباطه ببروتينات الدم.',
    effect: 'زيادة تحرر الجليميبيريد وانخفاض سكر الدم الشديد (Hypoglycemia).',
    management: 'ضبط جرعة الأماريل ومراقبة السكر بدقة.'
  },
  {
    id: 'aminoglycosides-cephalosporins',
    drugA: 'Aminoglycosides (e.g., Gentamicin)',
    drugB: 'Cephalosporins',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تأثير سام مشترك على الكلى.',
    effect: 'زيادة خطر الفشل الكلوي.',
    management: 'مراقبة تراكيز الأمينوغليكوزيدات والوظيفة الكلوية.'
  },
  {
    id: 'aminoglycosides-loop-diuretics',
    drugA: 'Aminoglycosides (e.g., Gentamicin)',
    drugB: 'Loop Diuretics (e.g., Furosemide)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تأثير سام مشترك على الأذن.',
    effect: 'زيادة خطر فقدان السمع أو تلف الأذن الداخلية (Ototoxicity).',
    management: 'تجنب الجمع أو المراقبة الدقيقة وفحص السمع.'
  },
  {
    id: 'amiodarone-digoxin',
    drugA: 'Amiodarone',
    drugB: 'Digoxin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'أميودارون يقلل تصفية الديجوكسين ويزيد تركيزه.',
    effect: 'زيادة خطر تسمم الديجوكسين (بطء القلب، الغثيان).',
    management: 'تقليل جرعة الديجوكسين بنسبة 50% عند بدء الأميودارون.'
  },
  {
    id: 'amiodarone-fentanyl',
    drugA: 'Amiodarone',
    drugB: 'Fentanyl',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تأثير مثبط إضافي على القلب والأوعية.',
    effect: 'انخفاض شديد في ضغط الدم واضطرابات خطيرة في نظم القلب.',
    management: 'تجنب هذه المشاركة قدر المستطاع ومراقبة ديناميكية الدم.'
  },
  {
    id: 'amiodarone-quinolones',
    drugA: 'Amiodarone',
    drugB: 'Quinolones (e.g., Levofloxacin)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'كلاهما يسبب استطالة فترة QT.',
    effect: 'زيادة خطر اضطراب نظم القلب الخطير (Torsades de Pointes).',
    management: 'تجنب الجمع.'
  },
  {
    id: 'amiodarone-simvastatin',
    drugA: 'Amiodarone',
    drugB: 'Simvastatin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط إنزيم CYP3A4.',
    effect: 'زيادة تركيز السيمفاستاتين وخطر انحلال العضلات.',
    management: 'لا تتجاوز جرعة 20 ملغ من سيمفاستاتين يومياً.'
  },
  {
    id: 'amoxicillin-khat',
    drugA: 'Amoxicillin',
    foodOrCondition: 'Khat (القات)',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'مادة التانين في القات ترتبط بالمضاد الحيوي.',
    effect: 'تقليل امتصاص وفعالية المضاد الحيوي.',
    management: 'الفصل بين تناول القات والمضاد الحيوي بساعتين على الأقل.'
  },
  {
    id: 'antacids-iron',
    drugA: 'Antacids',
    drugB: 'Iron Supplements',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تغيير حموضة المعدة يقلل امتصاص الحديد.',
    effect: 'نقص فعالية الحديد.',
    management: 'الفصل بين الجرعات بساعتين.'
  },
  {
    id: 'anticholinergics-glaucoma',
    drugA: 'Anticholinergics (e.g., Atropine)',
    foodOrCondition: 'Glaucoma (المياه الزرقاء)',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.HIGH,
    mechanism: 'توسيع حدقة العين يعيق تصريف السوائل.',
    effect: 'ارتفاع حاد في ضغط العين وفقدان البصر.',
    management: 'ممنوع الاستخدام في الجلوكوما ضيقة الزاوية.'
  },
  {
    id: 'aspirin-ibuprofen',
    drugA: 'Aspirin',
    drugB: 'Ibuprofen',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'التنافس على إنزيم COX-1.',
    effect: 'الإيبوبروفين قد يمنع التأثير القلبي الواقي للأسبرين.',
    management: 'تناول الأسبرين قبل الإيبوبروفين بـ 30 دقيقة على الأقل.'
  },
  {
    id: 'atenolol-ampicillin',
    drugA: 'Atenolol',
    drugB: 'Ampicillin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'الأمبيسيلين يقلل من امتصاص وتوافر الأتينولول.',
    effect: 'نقص الفعالية الخافضة لضغط الدم.',
    management: 'الفصل بين الجرعات ومراقبة ضغط الدم.'
  },
  {
    id: 'atorvastatin-grapefruit',
    drugA: 'Atorvastatin / Simvastatin',
    foodOrCondition: 'Grapefruit Juice',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تثبيط إنزيم CYP3A4 المعوي.',
    effect: 'زيادة امتصاص الستاتين وخطر الآثار الجانبية العضلية.',
    management: 'تجنب شرب عصير الجريب فروت.'
  },

  // ================= B =================
  {
    id: 'beta-blockers-asthma',
    drugA: 'Beta Blockers (Non-selective)',
    foodOrCondition: 'Asthma (الربو)',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.HIGH,
    mechanism: 'حصر مستقبلات بيتا-2 يسبب تضيق القصبات.',
    effect: 'أزمة ربو حادة.',
    management: 'تجنبها واستخدام البدائل الانتقائية (مثل Bisoprolol) بحذر.'
  },
  {
    id: 'beta-blockers-diabetes',
    drugA: 'Beta Blockers',
    foodOrCondition: 'Diabetes (السكري)',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'حجب أعراض هبوط السكر (مثل الرجفة والخفقان).',
    effect: 'عدم شعور المريض بنوبة هبوط السكر (Hypoglycemia Unawareness).',
    management: 'توعية المريض بأن التعرق قد يكون العلامة الوحيدة المتبقية.'
  },
  {
    id: 'bisphosphonates-food',
    drugA: 'Bisphosphonates (e.g., Alendronate)',
    foodOrCondition: 'Food (Any)',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.HIGH,
    mechanism: 'امتصاص ضعيف جداً يتأثر بأي طعام.',
    effect: 'عدم فاعلية الدواء.',
    management: 'يجب تناوله على معدة فارغة تماماً في الصباح مع كوب ماء.'
  },

  // ================= C =================
  {
    id: 'ciprofloxacin-dairy',
    drugA: 'Ciprofloxacin',
    foodOrCondition: 'Dairy Products (Milk/Yogurt)',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'الكالسيوم يرتبط بالدواء ويمنع امتصاصه.',
    effect: 'نقص فعالية المضاد الحيوي.',
    management: 'الفصل بساعتين على الأقل.'
  },
  {
    id: 'ciprofloxacin-theophylline',
    drugA: 'Ciprofloxacin',
    drugB: 'Theophylline',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تثبيط إنزيم CYP1A2.',
    effect: 'زيادة مستوى الثيوفيلين وخطر التسمم.',
    management: 'مراقبة مستوى الثيوفيلين أو تقليل جرعته.'
  },
  {
    id: 'clarithromycin-statins',
    drugA: 'Clarithromycin',
    drugB: 'Simvastatin / Atorvastatin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط إنزيم CYP3A4.',
    effect: 'تراكم الستاتين وزيادة خطر انحلال العضلات.',
    management: 'إيقاف الستاتين مؤقتاً أثناء العلاج.'
  },
  {
    id: 'clindamycin-aluminum',
    drugA: 'Clindamycin',
    drugB: 'Aluminum Salts (Kaolin/Pectin)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تقليل الامتصاص المعوي.',
    effect: 'تقليل فعالية المضاد الحيوي.',
    management: 'الفصل بين الجرعات.'
  },
  {
    id: 'clonidine-beta-blockers',
    drugA: 'Clonidine',
    drugB: 'Beta Blockers',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تفاعل معقد عند السحب المفاجئ.',
    effect: 'ارتفاع ضغط الدم الارتدادي الخطير (Rebound Hypertension).',
    management: 'سحب الدواء تدريجياً، وإيقاف حاصرات بيتا أولاً.'
  },
  {
    id: 'clopidogrel-omeprazole',
    drugA: 'Clopidogrel (Plavix)',
    drugB: 'Omeprazole (Losec)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تثبيط إنزيم CYP2C19 اللازم لتفعيل الكلوبيدوجريل.',
    effect: 'نقص فعالية مانع التجلط وزيادة خطر الجلطات.',
    management: 'استخدام بانتوبرازول كبديل آمن.'
  },
  {
    id: 'colchicine-macrolides',
    drugA: 'Colchicine',
    drugB: 'Macrolides (e.g., Clarithromycin)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط P-gp و CYP3A4.',
    effect: 'تسمم كولشيسين خطير جداً ومميت.',
    management: 'تجنب الجمع نهائياً.'
  },
  {
    id: 'colchicine-simvastatin',
    drugA: 'Colchicine',
    drugB: 'Simvastatin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تأثير سام مشترك على العضلات.',
    effect: 'زيادة خطر الاعتلال العضلي.',
    management: 'تجنب الجمع أو المراقبة الدقيقة.'
  },
  {
    id: 'corticosteroids-diabetes',
    drugA: 'Corticosteroids',
    foodOrCondition: 'Diabetes',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'زيادة مقاومة الأنسولين وإنتاج الجلوكوز.',
    effect: 'ارتفاع سكر الدم وفقدان السيطرة عليه.',
    management: 'تعديل جرعات الأنسولين أو أدوية السكر.'
  },
  {
    id: 'cyclosporine-rifampin',
    drugA: 'Cyclosporine',
    drugB: 'Rifampin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تحفيز إنزيمات الكبد (CYP3A4).',
    effect: 'نقص شديد في مستوى السيكلوسبورين ورفض العضو المزروع.',
    management: 'تجنب الجمع، أو زيادة جرعة السيكلوسبورين بشكل كبير مع المراقبة.'
  },

  // ================= D =================
  {
    id: 'dapsone-trimethoprim',
    drugA: 'Dapsone',
    drugB: 'Trimethoprim',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تنافس على الإطراح الكلوي.',
    effect: 'زيادة تراكيز كلا الدوائين وخطر السمية.',
    management: 'مراقبة الآثار الجانبية.'
  },
  {
    id: 'digoxin-cholestyramine',
    drugA: 'Digoxin',
    drugB: 'Cholestyramine',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'ارتباط الدواء في الأمعاء.',
    effect: 'نقص امتصاص الديجوكسين.',
    management: 'الفصل بـ 4 ساعات على الأقل.'
  },
  {
    id: 'digoxin-diuretics',
    drugA: 'Digoxin',
    drugB: 'Diuretics (Furosemide/Thiazides)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'نقص البوتاسيوم والمغنيسيوم.',
    effect: 'زيادة حساسية القلب للديجوكسين وحدوث التسمم.',
    management: 'مراقبة البوتاسيوم وتعويضه.'
  },
  {
    id: 'digoxin-licorice',
    drugA: 'Digoxin',
    foodOrCondition: 'Licorice (العرقسوس)',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.HIGH,
    mechanism: 'العرقسوس يسبب فقدان البوتاسيوم.',
    effect: 'زيادة سمية الديجوكسين.',
    management: 'تجنب العرقسوس.'
  },
  {
    id: 'digoxin-verapamil',
    drugA: 'Digoxin',
    drugB: 'Verapamil',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تقليل تصفية الديجوكسين.',
    effect: 'تسمم بالديجوكسين.',
    management: 'تقليل جرعة الديجوكسين.'
  },
  {
    id: 'domperidone-antacids',
    drugA: 'Domperidone',
    drugB: 'Antacids',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تغيير pH المعدة.',
    effect: 'تقليل امتصاص الدومبيريدون.',
    management: 'الفصل بين الجرعات.'
  },
  {
    id: 'doxycycline-dairy',
    drugA: 'Doxycycline',
    foodOrCondition: 'Dairy Products',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'ارتباط بالكالسيوم.',
    effect: 'تقليل الامتصاص.',
    management: 'الفصل بساعتين.'
  },

  // ================= F =================
  {
    id: 'fluconazole-atorvastatin',
    drugA: 'Fluconazole',
    drugB: 'Atorvastatin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط CYP3A4.',
    effect: 'زيادة خطر انحلال العضلات.',
    management: 'تجنب الجمع أو تقليل جرعة الستاتين.'
  },
  {
    id: 'fluoxetine-maois',
    drugA: 'Fluoxetine (Prozac)',
    drugB: 'MAOIs',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'زيادة مفرطة في السيروتونين.',
    effect: 'متلازمة السيروتونين القاتلة.',
    management: 'فترة غسيل لمدة 5 أسابيع بعد إيقاف الفلوكستين.'
  },
  {
    id: 'fluoxetine-tramadol',
    drugA: 'Fluoxetine',
    drugB: 'Tramadol',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط CYP2D6 وزيادة السيروتونين.',
    effect: 'تقليل فعالية الترامادول (كمسكن) وزيادة خطر التشنجات ومتلازمة السيروتونين.',
    management: 'تجنب الجمع.'
  },

  // ================= G =================
  {
    id: 'g6pd-sulfa',
    drugA: 'G6PD Deficiency',
    foodOrCondition: 'Sulfa Drugs / Fava Beans',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.HIGH,
    mechanism: 'إجهاد تأكسدي.',
    effect: 'تكسر كريات الدم الحمراء (Hemolysis).',
    management: 'تجنب هذه الأدوية والأطعمة.'
  },
  {
    id: 'gentamicin-furosemide',
    drugA: 'Gentamicin',
    drugB: 'Furosemide',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'سمية مشتركة.',
    effect: 'خطر فقدان السمع الدائم.',
    management: 'تجنب الجمع أو المراقبة الحثيثة.'
  },

  // ================= I =================
  {
    id: 'iron-levothyroxine',
    drugA: 'Iron Supplements',
    drugB: 'Levothyroxine',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'ارتباط في الجهاز الهضمي.',
    effect: 'نقص امتصاص هرمون الغدة الدرقية.',
    management: 'الفصل بـ 4 ساعات على الأقل.'
  },
  {
    id: 'iron-methyldopa',
    drugA: 'Iron Supplements',
    drugB: 'Methyldopa',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تقليل الامتصاص.',
    effect: 'نقص فعالية خفض الضغط.',
    management: 'الفصل بين الجرعات.'
  },
  {
    id: 'iron-tea',
    drugA: 'Iron Supplements',
    foodOrCondition: 'Tea / Coffee',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'التانين يرتبط بالحديد.',
    effect: 'منع امتصاص الحديد.',
    management: 'تجنب الشاي لمدة ساعتين بعد الحديد.'
  },
  {
    id: 'isotretinoin-pregnancy',
    drugA: 'Isotretinoin',
    foodOrCondition: 'Pregnancy',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.CONTRAINDICATED,
    mechanism: 'ماسخ للأجنة.',
    effect: 'تشوهات خلقية شديدة.',
    management: 'ممنوع قطعياً.'
  },

  // ================= L =================
  {
    id: 'levodopa-b6',
    drugA: 'Levodopa',
    drugB: 'Vitamin B6',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'زيادة تحويل الليفودوبا خارج الدماغ.',
    effect: 'نقص فعالية الدواء.',
    management: 'تجنب مكملات B6 العالية (إلا مع كاربيدوبا).'
  },
  {
    id: 'levodopa-metoclopramide',
    drugA: 'Levodopa',
    drugB: 'Metoclopramide',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'زيادة سرعة إفراغ المعدة وتضاد على الدوبامين.',
    effect: 'تغير امتصاص ونقص فعالية.',
    management: 'تجنب الجمع.'
  },
  {
    id: 'lithium-nsaids',
    drugA: 'Lithium',
    drugB: 'NSAIDs',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تقليل الإطراح الكلوي لليثيوم.',
    effect: 'تسمم بالليثيوم.',
    management: 'تجنب الجمع أو مراقبة الليثيوم.'
  },

  // ================= M =================
  {
    id: 'maois-tyramine',
    drugA: 'MAOIs',
    foodOrCondition: 'Aged Cheese / Cured Meats',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.HIGH,
    mechanism: 'عدم تكسير التيرامين.',
    effect: 'أزمة ارتفاع ضغط دم قاتلة.',
    management: 'تجنب الأطعمة الغنية بالتيرامين.'
  },
  {
    id: 'mebendazole-metronidazole',
    drugA: 'Mebendazole',
    drugB: 'Metronidazole',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'غير معروفة بدقة.',
    effect: 'متلازمة ستيفنز جونسون.',
    management: 'تجنب الجمع.'
  },
  {
    id: 'metformin-renal',
    drugA: 'Metformin',
    foodOrCondition: 'Renal Impairment',
    type: InteractionType.DRUG_DISEASE,
    severity: InteractionSeverity.CONTRAINDICATED,
    mechanism: 'تراكم الدواء.',
    effect: 'حماض لاكتيكي (Lactic Acidosis).',
    management: 'تعديل الجرعة أو الإيقاف حسب وظائف الكلى.'
  },
  {
    id: 'methotrexate-nsaids',
    drugA: 'Methotrexate',
    drugB: 'NSAIDs / Penicillins',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تقليل الإطراح الكلوي.',
    effect: 'تسمم بالميثوتريكسات (تثبيط نقي العظم).',
    management: 'تجنب الجمع.'
  },
  {
    id: 'metronidazole-alcohol',
    drugA: 'Metronidazole',
    foodOrCondition: 'Alcohol',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تثبيط هضم الكحول (Disulfiram-like).',
    effect: 'قيء شديد، احمرار، تسرع قلب.',
    management: 'تجنب الكحول تماماً.'
  },

  // ================= O =================
  {
    id: 'oral-contraceptives-antibiotics',
    drugA: 'Oral Contraceptives',
    drugB: 'Rifampicin / Broad Spectrum Antibiotics',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تحفيز الإنزيمات (ريفامبيسين) أو قتل البكتيريا المعوية.',
    effect: 'فشل منع الحمل.',
    management: 'استخدام وسيلة إضافية.'
  },

  // ================= S =================
  {
    id: 'sildenafil-nitrates',
    drugA: 'Sildenafil (Viagra)',
    drugB: 'Nitrates (Nitroglycerin)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.CONTRAINDICATED,
    mechanism: 'توسع وعائي شديد.',
    effect: 'هبوط ضغط قاتل.',
    management: 'ممنوع الجمع.'
  },
  {
    id: 'spironolactone-ace',
    drugA: 'Spironolactone',
    drugB: 'ACE Inhibitors',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'كلاهما يرفع البوتاسيوم.',
    effect: 'ارتفاع خطير في بوتاسيوم الدم.',
    management: 'مراقبة البوتاسيوم.'
  },
  {
    id: 'spironolactone-septrin',
    drugA: 'Spironolactone',
    drugB: 'Trimethoprim (Septrin)',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'تأثير مشترك لرفع البوتاسيوم.',
    effect: 'توقف القلب والموت المفاجئ (خاصة عند كبار السن).',
    management: 'تجنب الجمع.'
  },

  // ================= T =================
  {
    id: 'theophylline-ciprofloxacin',
    drugA: 'Theophylline',
    drugB: 'Ciprofloxacin',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تثبيط CYP1A2.',
    effect: 'تسمم بالثيوفيلين (تشنجات).',
    management: 'تقليل جرعة الثيوفيلين.'
  },
  {
    id: 'theophylline-smoking',
    drugA: 'Theophylline',
    foodOrCondition: 'Smoking',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تحفيز CYP1A2.',
    effect: 'نقص فعالية الدواء.',
    management: 'زيادة الجرعة للمدخنين.'
  },

  // ================= V =================
  {
    id: 'vitamin-b12-diclofenac',
    drugA: 'Vitamin B12 Injection',
    drugB: 'Diclofenac Injection',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'عدم توافق كيميائي.',
    effect: 'ترسب في المحلول.',
    management: 'عدم الخلط في نفس الحقنة.'
  },

  // ================= W =================
  {
    id: 'warfarin-aspirin',
    drugA: 'Warfarin',
    drugB: 'Aspirin / NSAIDs',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.HIGH,
    mechanism: 'زيادة سيولة الدم وتأثير على الصفائح.',
    effect: 'نزيف خطير.',
    management: 'تجنب الجمع.'
  },
  {
    id: 'warfarin-vitamin-k',
    drugA: 'Warfarin',
    foodOrCondition: 'Vitamin K (Green Leafy Veg)',
    type: InteractionType.DRUG_FOOD,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'فيتامين K يعاكس الوارفارين.',
    effect: 'نقص فعالية الوارفارين (تجلط).',
    management: 'ثبات كمية الخضروات يومياً.'
  },

  // ================= Z =================
  {
    id: 'zinc-tetracycline',
    drugA: 'Zinc',
    drugB: 'Tetracyclines / Quinolones',
    type: InteractionType.DRUG_DRUG,
    severity: InteractionSeverity.MODERATE,
    mechanism: 'تشكيل معقدات (Chelation).',
    effect: 'نقص امتصاص المضاد الحيوي.',
    management: 'الفصل بساعتين.'
  }
];

// قائمة فريدة بجميع العناصر للبحث
export const DRUG_LIST: {id: string, name: string}[] = Array.from(new Set([
  ...DRUG_INTERACTIONS.map(d => d.drugA),
  ...DRUG_INTERACTIONS.map(d => d.drugB).filter(Boolean) as string[],
  ...DRUG_INTERACTIONS.map(d => d.foodOrCondition).filter(Boolean) as string[]
])).sort().map((name, index) => ({ id: String(index), name }));