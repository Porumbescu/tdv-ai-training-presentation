export interface AudioReview {
  id: string
  date: string
  agentName: string
  clientName: string
  durationSeconds: number
  transcriptText: string
  summary: string
  grade: number
  explanation: string
  citedFaqIds: string[]
  citedDocumentIds: string[]
  reviewed: boolean
  reviewedBy: string | null
  reviewedAt: string | null
  helpdeskComment: string
}

export const mockReviews: AudioReview[] = [
  {
    id: 'rev-1',
    date: '2026-05-12 10:42',
    agentName: 'Andreea P.',
    clientName: 'Client #4821',
    durationSeconds: 312,
    transcriptText:
      'Agent: Bună ziua, cu ce vă pot ajuta?\nClient: Aș vrea să știu comisionul pentru o tranzacție mică.\nAgent: Pentru sume sub 1000 RON, comisionul minim este 1.95 RON.\nClient: Și peste?\nAgent: 0.65% din valoarea tranzacției.\nClient: Mulțumesc.\nAgent: Cu plăcere. O zi bună.',
    summary:
      'Clientul a întrebat despre comisioanele de tranzacționare pentru sume mici. Agentul a oferit informații corecte și complete.',
    grade: 9.2,
    explanation:
      'Răspunsul agentului a fost clar, complet și politicos. Am folosit răspunsul de la întrebarea „Care e comisionul pentru tranzacții sub 1000 RON?” pentru a verifica acuratețea informațiilor oferite. Documentul „Ghid comisioane 2026.pdf” confirmă procentul de 0.65%.',
    citedFaqIds: ['faq-1'],
    citedDocumentIds: ['doc-1'],
    reviewed: false,
    reviewedBy: null,
    reviewedAt: null,
    helpdeskComment: '',
  },
  {
    id: 'rev-2',
    date: '2026-05-12 09:15',
    agentName: 'Mihai D.',
    clientName: 'Client #3110',
    durationSeconds: 188,
    transcriptText:
      'Agent: Tradeville, bună ziua.\nClient: Am o întrebare despre retragere.\nAgent: Spuneți-mi.\nClient: Cât durează?\nAgent: Depinde de bancă, undeva la 3-5 zile.\nClient: OK, mulțumesc.',
    summary:
      'Clientul a întrebat durata procesării retragerilor. Agentul a oferit un interval estimat, dar incorect.',
    grade: 5.4,
    explanation:
      'Răspunsul a fost incomplet și parțial greșit. Conform întrebării „Ce documente sunt necesare pentru retragere?”, procesarea durează 1-2 zile lucrătoare, nu 3-5. Documentul „Politica de retragere fonduri.pdf” confirmă termenul corect.',
    citedFaqIds: ['faq-3'],
    citedDocumentIds: ['doc-4'],
    reviewed: false,
    reviewedBy: null,
    reviewedAt: null,
    helpdeskComment: '',
  },
  {
    id: 'rev-3',
    date: '2026-05-11 16:20',
    agentName: 'Andreea P.',
    clientName: 'Client #5092',
    durationSeconds: 422,
    transcriptText:
      'Agent: Bună ziua.\nClient: Am încercat să tranzacționez ieri și nu a mers, ce s-a întâmplat?\nAgent: Ieri a fost pauză tehnică între 12:55 și 13:00, posibil să fi nimerit în acest interval.\nClient: Aha, înțeleg.',
    summary: 'Clientul a întâlnit o problemă de tranzacționare. Agentul a explicat pauza tehnică.',
    grade: 8.7,
    explanation:
      'Răspuns corect și prompt. Am folosit răspunsul de la întrebarea „Care e programul de tranzacționare BVB?” pentru a confirma intervalul pauzei tehnice.',
    citedFaqIds: ['faq-4'],
    citedDocumentIds: [],
    reviewed: true,
    reviewedBy: 'Cristina M.',
    reviewedAt: '2026-05-11 17:00',
    helpdeskComment: 'OK, agent a răspuns corect.',
  },
  {
    id: 'rev-4',
    date: '2026-05-11 14:08',
    agentName: 'Mihai D.',
    clientName: 'Client #2241',
    durationSeconds: 95,
    transcriptText:
      'Agent: Tradeville.\nClient: Cont demo?\nAgent: Pe site, secțiunea „Cont demo”, validare în 2 ore.\nClient: Mersi.',
    summary: 'Client a întrebat despre contul demo. Agent a răspuns rapid și complet.',
    grade: 9.5,
    explanation:
      'Răspuns scurt, dar exact. Am folosit răspunsul de la întrebarea „Cum deschid un cont demo?” pentru verificare.',
    citedFaqIds: ['faq-2'],
    citedDocumentIds: ['doc-2'],
    reviewed: true,
    reviewedBy: 'Cristina M.',
    reviewedAt: '2026-05-11 15:30',
    helpdeskComment: '',
  },
]
