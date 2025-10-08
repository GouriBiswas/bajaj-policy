import { PolicyDocument } from '@/types';
import { generateId } from './utils';

export const mockPolicyQuestions: string[] = [
  'What is the grace period for premium payment under the National Parivar Mediclaim Plus Policy?',
  'What is the waiting period for pre-existing diseases (PED) to be covered?',
  'Does this policy cover maternity expenses, and what are the conditions?',
  'What is the waiting period for cataract surgery?',
  'Are the medical expenses for an organ donor covered under this policy?',
  'What is the No Claim Discount (NCD) offered in this policy?',
  'Is there a benefit for preventive health check-ups?',
  "How does the policy define a 'Hospital'?",
  'What is the extent of coverage for AYUSH treatments?',
  'Are there any sub-limits on room rent and ICU charges for Plan A?',
];

export function generateMockAnswer(question: string): string {
  const normalized = question.toLowerCase();
  const answerMap: Record<string, string> = {
    'grace period':
      'The Grace Period for payment of the premium shall be thirty days. Coverage shall not be available during the period for which no premium is received.',
    'pre-existing diseases':
      'Expenses related to Pre-Existing Diseases (PED) shall be excluded until the expiry of thirty-six (36) months of continuous coverage after the date of inception of the first policy.',
    maternity:
      'Maternity expenses are covered after 24 months of continuous coverage. Coverage includes normal delivery (up to INR 30,000 in Plan A) and caesarean section (up to INR 50,000 in Plan A). Plans B and C cover up to the Sum Insured.',
    cataract:
      'Cataract surgery is covered subject to waiting period conditions and sub-limits as per the plan selected. Please refer to the policy schedule for plan-wise limits.',
    donor:
      'Medical expenses for an organ donor are covered as per policy terms, limited to the extent of the organ donor’s treatment for harvesting the organ.',
    ncd:
      'The policy offers a No Claim Discount (NCD) that increases the sum insured or provides premium discounts on renewal, subject to terms and conditions.',
    check:
      'Preventive health check-up benefits are available after a specified policy period without claims, as per plan terms.',
    hospital:
      "A 'Hospital' is defined as an institution with in-patient facilities, qualified nursing staff and medical practitioners, and maintains daily medical records, among other criteria.",
    ayush:
      'AYUSH treatments are covered up to specified limits as per the plan selected and policy conditions.',
    'room rent':
      'Plan A may have sub-limits on room rent and ICU charges. Please refer to the policy schedule for exact limits.',
  };

  for (const key of Object.keys(answerMap)) {
    if (normalized.includes(key)) {
      return answerMap[key];
    }
  }

  return 'I found relevant information in the policy. Key terms include grace period (30 days), PED waiting period (36 months), and maternity coverage after 24 months, among others. Please refer to the attached policy document for full details.';
}

export function getPolicyDocument(): PolicyDocument {
  return {
    id: generateId('doc'),
    url: 'https://hackrx.blob.core.windows.net/assets/policy.pdf',
    name: 'National Parivar Mediclaim Plus Policy',
    type: 'application/pdf',
  };
}


