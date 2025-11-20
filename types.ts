
export enum InteractionSeverity {
  HIGH = 'خطير جداً',
  MODERATE = 'متوسط/يستوجب الحذر',
  LOW = 'بسيط',
  CONTRAINDICATED = 'ممنوع الاستخدام'
}

export enum InteractionType {
  DRUG_DRUG = 'دواء - دواء',
  DRUG_FOOD = 'دواء - غذاء',
  DRUG_DISEASE = 'دواء - مرض'
}

export interface InteractionData {
  id: string;
  drugA: string;
  drugB?: string; // For drug-drug
  foodOrCondition?: string; // For drug-food or drug-disease
  type: InteractionType;
  severity: InteractionSeverity;
  mechanism: string; // The "Why"
  effect: string; // The result
  management: string; // What to do
}

export interface DrugInfo {
  nameAr: string;
  nameEn: string;
  description?: string;
}
