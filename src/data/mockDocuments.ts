import type { AiCode } from './mockFaqs'

export interface DocumentItem {
  id: string
  filename: string
  fileType: 'pdf' | 'docx'
  sizeBytes: number
  uploadedBy: string
  uploadedAt: string
  availableFor: AiCode[]
}

export const mockDocuments: DocumentItem[] = [
  {
    id: 'doc-1',
    filename: 'Ghid comisioane 2026.pdf',
    fileType: 'pdf',
    sizeBytes: 412_000,
    uploadedBy: 'Andreea P.',
    uploadedAt: '2026-04-10',
    availableFor: ['broker', 'audio'],
  },
  {
    id: 'doc-2',
    filename: 'Procedură deschidere cont.docx',
    fileType: 'docx',
    sizeBytes: 88_500,
    uploadedBy: 'Mihai D.',
    uploadedAt: '2026-04-14',
    availableFor: ['broker'],
  },
  {
    id: 'doc-3',
    filename: 'Răspunsuri standard helpdesk.pdf',
    fileType: 'pdf',
    sizeBytes: 1_205_000,
    uploadedBy: 'Cristina M.',
    uploadedAt: '2026-04-18',
    availableFor: ['audio'],
  },
  {
    id: 'doc-4',
    filename: 'Politica de retragere fonduri.pdf',
    fileType: 'pdf',
    sizeBytes: 256_000,
    uploadedBy: 'Andreea P.',
    uploadedAt: '2026-04-22',
    availableFor: ['broker', 'audio'],
  },
]
