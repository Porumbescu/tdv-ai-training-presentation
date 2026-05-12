export type AiCode = 'broker' | 'audio'

export interface Faq {
  id: string
  question: string
  answer: string
  active: boolean
  availableFor: AiCode[]
  createdBy: string
  createdAt: string
}

export const mockFaqs: Faq[] = [
  {
    id: 'faq-1',
    question: 'Care e comisionul pentru tranzacții sub 1000 RON?',
    answer: 'Comisionul minim este 1.95 RON, iar peste 1000 RON se aplică 0.65% din valoare.',
    active: true,
    availableFor: ['broker', 'audio'],
    createdBy: 'Andreea P.',
    createdAt: '2026-04-12',
  },
  {
    id: 'faq-2',
    question: 'Cum deschid un cont demo?',
    answer: 'Pe site, secțiunea „Cont demo”. Validarea se face în maxim 2 ore.',
    active: true,
    availableFor: ['broker'],
    createdBy: 'Mihai D.',
    createdAt: '2026-04-15',
  },
  {
    id: 'faq-3',
    question: 'Ce documente sunt necesare pentru retragere?',
    answer: 'Doar IBAN-ul atașat contului. Procesarea durează 1-2 zile lucrătoare.',
    active: true,
    availableFor: ['audio'],
    createdBy: 'Cristina M.',
    createdAt: '2026-04-20',
  },
  {
    id: 'faq-4',
    question: 'Care e programul de tranzacționare BVB?',
    answer: 'Luni-Vineri, 10:00 - 17:55, cu pauză tehnică 12:55 - 13:00.',
    active: true,
    availableFor: ['broker', 'audio'],
    createdBy: 'Andreea P.',
    createdAt: '2026-04-22',
  },
  {
    id: 'faq-5',
    question: 'Suport pentru aplicația mobilă?',
    answer: 'Trimite email pe support@tradeville.ro cu screenshot și versiunea aplicației.',
    active: false,
    availableFor: ['broker'],
    createdBy: 'Mihai D.',
    createdAt: '2026-04-25',
  },
]
