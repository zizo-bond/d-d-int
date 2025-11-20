import React from 'react';

export const SafetyTips: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-8 border border-teal-100">
      <h2 className="text-2xl font-bold text-teal-800 mb-6 border-b pb-4 flex items-center gap-2">
        <span>📋</span> قواعد السالمة وتنبيهات هامة
      </h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Common Errors */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-red-600 flex items-center gap-2 bg-red-50 p-2 rounded">
            <span>🚫</span> أخطاء شائعة يجب تجنبها
          </h3>
          <ul className="space-y-3 text-gray-700 text-sm list-disc list-inside marker:text-red-400">
            <li>
              <span className="font-bold">أقراص الفحم:</span> لا تتناولها مع أي دواء آخر لأنها تمنع امتصاصه.
            </li>
            <li>
              <span className="font-bold">الشاي والقهوة:</span> يمنع شربها مع أقراص الحديد لأنها تقلل الامتصاص (بسبب التانين).
            </li>
            <li>
              <span className="font-bold">المشروبات الغازية:</span> تسبب تداخلاً في الامتصاص مع معظم المواد الفعالة.
            </li>
            <li>
              <span className="font-bold">المشروبات الساخنة:</span> الحرارة العالية قد تدمر المادة الفعالة لبعض الأدوية.
            </li>
            <li>
              <span className="font-bold">طحن الحبوب:</span> لا تطحن أو تكسر الحبوب دون استشارة، فقد يؤثر ذلك على آلية عمل الدواء (خاصة ممتدة المفعول).
            </li>
             <li>
              <span className="font-bold">ملاعق الطعام:</span> لا تستخدم ملاعق الطعام لعيار الدواء، استخدم المكيال المرفق أو الحقنة لضمان الجرعة.
            </li>
          </ul>
        </div>

        {/* Specific Warnings */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-orange-600 flex items-center gap-2 bg-orange-50 p-2 rounded">
            <span>⚠️</span> تحذيرات خاصة
          </h3>
          <ul className="space-y-3 text-gray-700 text-sm list-disc list-inside marker:text-orange-400">
            <li>
              <span className="font-bold">حقنة الفولتارين (Diclofenac):</span> ممنوع خلطها في نفس الحقنة مع فيتامين B12 أو ديكساميثازون لتجنب الترسيب.
            </li>
            <li>
              <span className="font-bold">مرضى الكبد:</span> تجنب إعطاء الحديد لهم لأن الزيادة في الحديد تضر الكبد وتزيد إنزيماته.
            </li>
            <li>
              <span className="font-bold">ألم البطن غير المشخص:</span> تجنب المسكنات القوية قبل التشخيص لأنها قد تخفي أعراض خطيرة مثل الزائدة الدودية.
            </li>
            <li>
              <span className="font-bold">كبار السن:</span> ممنوع إعطاء دواء Septrin للمرضى الذين يعالجون بـ Aldactone لتجنب الارتفاع القاتل في البوتاسيوم.
            </li>
            <li>
              <span className="font-bold">الحمل:</span> تجنب التتراسيكلين (يصبغ أسنان الجنين)، والكلورامفينيكول (متلازمة الطفل الرمادي).
            </li>
          </ul>
        </div>
      </div>

      {/* Additional Info Box */}
      <div className="mt-6 bg-teal-50 p-4 rounded-lg text-sm text-teal-800 border border-teal-200">
        <strong>💡 هل تعلم؟</strong>
        <p className="mt-1">
          عند تناول المضادات الحيوية، يفضل الانتظار لمدة ساعتين على الأقل قبل تناول منتجات الألبان أو مكملات الفيتامينات والمعادن لضمان الامتصاص الكامل.
        </p>
      </div>
    </div>
  );
};
