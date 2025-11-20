import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { InteractionCard } from './components/InteractionCard';
import { SafetyTips } from './components/SafetyTips';
import { DRUG_INTERACTIONS, DRUG_LIST } from './data';
import { InteractionType } from './types';

function App() {
  const [query1, setQuery1] = useState('');
  const [query2, setQuery2] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<InteractionType | 'ALL'>('ALL');
  
  const [showSuggestions1, setShowSuggestions1] = useState(false);
  const [showSuggestions2, setShowSuggestions2] = useState(false);
  
  const searchContainer1Ref = useRef<HTMLDivElement>(null);
  const searchContainer2Ref = useRef<HTMLDivElement>(null);

  // تصفية المقترحات للقوائم المنسدلة
  const getSuggestions = (query: string) => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return DRUG_LIST.filter(item => 
      item.name.toLowerCase().includes(q)
    ).slice(0, 8);
  };

  const suggestions1 = useMemo(() => getSuggestions(query1), [query1]);
  const suggestions2 = useMemo(() => getSuggestions(query2), [query2]);

  // تصفية بطاقات التفاعل بناءً على المربعين
  const filteredInteractions = useMemo(() => {
    const q1 = query1.toLowerCase().trim();
    const q2 = query2.toLowerCase().trim();

    return DRUG_INTERACTIONS.filter(interaction => {
      // 1. Check Filter Type
      const matchesFilter = selectedFilter === 'ALL' || interaction.type === selectedFilter;
      if (!matchesFilter) return false;

      // Helper function to check if interaction involves a search term
      const involvesTerm = (term: string) => {
        return (
          interaction.drugA.toLowerCase().includes(term) ||
          (interaction.drugB && interaction.drugB.toLowerCase().includes(term)) ||
          (interaction.foodOrCondition && interaction.foodOrCondition.toLowerCase().includes(term))
        );
      };

      // 2. Check Search Queries
      if (q1 && q2) {
        // إذا كان المربعان ممتلئين، يجب أن يحتوي التفاعل على كلا العنصرين
        return involvesTerm(q1) && involvesTerm(q2);
      } else if (q1) {
        // بحث بالمربع الأول فقط
        return involvesTerm(q1);
      } else if (q2) {
        // بحث بالمربع الثاني فقط
        return involvesTerm(q2);
      } else {
        // لا يوجد بحث، عرض الكل
        return true;
      }
    });
  }, [query1, query2, selectedFilter]);

  // إغلاق القوائم عند النقر خارجها
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainer1Ref.current && !searchContainer1Ref.current.contains(event.target as Node)) {
        setShowSuggestions1(false);
      }
      if (searchContainer2Ref.current && !searchContainer2Ref.current.contains(event.target as Node)) {
        setShowSuggestions2(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectSuggestion = (name: string, box: 1 | 2) => {
    if (box === 1) {
      setQuery1(name);
      setShowSuggestions1(false);
    } else {
      setQuery2(name);
      setShowSuggestions2(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 font-sans">
      <Header />

      <main className="container mx-auto px-4 mt-8">
        
        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 relative z-20 border-t-4 border-teal-600">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">فحص التداخلات</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              أدخل اسم العنصر الأول (دواء) في المربع الأول، واسم العنصر الثاني (دواء آخر، غذاء، أو مرض) في المربع الثاني للتحقق من وجود تداخل بينهما.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-start justify-center max-w-5xl mx-auto">
            
            {/* Search Box 1 */}
            <div className="relative w-full md:w-1/2" ref={searchContainer1Ref}>
              <label className="block text-sm font-bold text-teal-800 mb-2 mr-1">الطرف الأول (دواء)</label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="ابحث عن دواء... (مثال: Warfarin)"
                  className="w-full p-4 pr-12 rounded-lg border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-lg shadow-sm transition-all bg-white focus:ring-2 focus:ring-teal-100"
                  value={query1}
                  onChange={(e) => {
                    setQuery1(e.target.value);
                    setShowSuggestions1(true);
                  }}
                  onFocus={() => setShowSuggestions1(true)}
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-teal-500 pointer-events-none bg-teal-50 p-1 rounded-full">
                  <span className="text-xl">💊</span>
                </div>
              </div>
              {/* Suggestions 1 */}
              {showSuggestions1 && suggestions1.length > 0 && (
                <ul className="absolute w-full bg-white mt-2 rounded-lg shadow-xl border border-gray-100 max-h-60 overflow-y-auto z-50 text-right ring-1 ring-black ring-opacity-5">
                  {suggestions1.map((item) => (
                    <li 
                      key={item.id}
                      onClick={() => handleSelectSuggestion(item.name, 1)}
                      className="p-3 hover:bg-teal-50 cursor-pointer border-b border-gray-50 last:border-none transition-colors text-gray-700 font-medium flex items-center justify-between"
                    >
                      <span>{item.name}</span>
                      <span className="text-xs text-gray-400">إضافة</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Interaction Icon */}
            <div className="hidden md:flex flex-col items-center justify-center pt-8 text-gray-300">
              <div className="bg-teal-50 p-3 rounded-full shadow-inner">
                <span className="text-2xl transform scale-150 inline-block">⚡</span>
              </div>
            </div>

            {/* Search Box 2 */}
            <div className="relative w-full md:w-1/2" ref={searchContainer2Ref}>
              <label className="block text-sm font-bold text-teal-800 mb-2 mr-1">الطرف الثاني (دواء، غذاء، مرض)</label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="ابحث عن... (مثال: Aspirin, Milk)"
                  className="w-full p-4 pr-12 rounded-lg border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-lg shadow-sm transition-all bg-white focus:ring-2 focus:ring-teal-100"
                  value={query2}
                  onChange={(e) => {
                    setQuery2(e.target.value);
                    setShowSuggestions2(true);
                  }}
                  onFocus={() => setShowSuggestions2(true)}
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-teal-500 pointer-events-none bg-teal-50 p-1 rounded-full">
                   <span className="text-xl">🔄</span>
                </div>
              </div>
              {/* Suggestions 2 */}
              {showSuggestions2 && suggestions2.length > 0 && (
                <ul className="absolute w-full bg-white mt-2 rounded-lg shadow-xl border border-gray-100 max-h-60 overflow-y-auto z-50 text-right ring-1 ring-black ring-opacity-5">
                  {suggestions2.map((item) => (
                    <li 
                      key={item.id}
                      onClick={() => handleSelectSuggestion(item.name, 2)}
                      className="p-3 hover:bg-teal-50 cursor-pointer border-b border-gray-50 last:border-none transition-colors text-gray-700 font-medium flex items-center justify-between"
                    >
                      <span>{item.name}</span>
                      <span className="text-xs text-gray-400">إضافة</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </div>

          {/* Clear Button */}
          {(query1 || query2) && (
            <div className="text-center mt-6">
              <button 
                onClick={() => { setQuery1(''); setQuery2(''); }}
                className="text-sm text-red-500 hover:text-white hover:bg-red-500 border border-red-200 px-4 py-1 rounded-full transition-all duration-200"
              >
                مسح البحث ✕
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mt-10 relative z-10 border-t pt-6 border-gray-100">
            <button
              onClick={() => setSelectedFilter('ALL')}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${selectedFilter === 'ALL' ? 'bg-teal-600 text-white border-teal-600 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedFilter(InteractionType.DRUG_DRUG)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${selectedFilter === InteractionType.DRUG_DRUG ? 'bg-teal-600 text-white border-teal-600 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              دواء - دواء
            </button>
            <button
              onClick={() => setSelectedFilter(InteractionType.DRUG_FOOD)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${selectedFilter === InteractionType.DRUG_FOOD ? 'bg-teal-600 text-white border-teal-600 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              دواء - غذاء
            </button>
            <button
              onClick={() => setSelectedFilter(InteractionType.DRUG_DISEASE)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${selectedFilter === InteractionType.DRUG_DISEASE ? 'bg-teal-600 text-white border-teal-600 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              دواء - مرض
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-0">
          {filteredInteractions.length > 0 ? (
            filteredInteractions.map(interaction => (
              <InteractionCard key={interaction.id} interaction={interaction} />
            ))
          ) : (
            <div className="col-span-full text-center py-16 text-gray-500 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-6xl mb-4 opacity-30">🔍</div>
              <p className="text-xl mb-2 font-bold text-gray-700">لم يتم العثور على نتائج</p>
              <p className="text-sm text-gray-400 max-w-md mx-auto">
                {query1 && query2 
                  ? "لا يوجد تداخل مسجل بين هذين العنصرين في قاعدة البيانات الحالية. تأكد من صحة الأسماء أو جرب البحث بالاسم العلمي." 
                  : "جرب البحث عن أسماء أدوية شائعة مثل Warfarin, Panadol, Flagyl"}
              </p>
            </div>
          )}
        </div>

        {/* Safety Section */}
        <SafetyTips />

        {/* Disclaimer */}
        <div className="mt-12 p-4 bg-amber-50 border border-amber-200 rounded-lg text-center text-sm text-amber-900 shadow-sm">
          <strong>تنبيه هام:</strong> هذه المعلومات لأغراض تعليمية وتثقيفية فقط بناءً على المصادر المرفقة. لا تغني عن استشارة الطبيب أو الصيدالني.
        </div>
      </main>
    </div>
  );
}

export default App;