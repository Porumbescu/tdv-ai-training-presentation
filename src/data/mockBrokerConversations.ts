export interface BrokerConversation {
  id: string
  date: string
  clientName: string
  messageCount: number
  lastMessage: string
}

export const mockBrokerConversations: BrokerConversation[] = [
  {
    id: 'conv-1',
    date: '2026-05-12 11:02',
    clientName: 'Client #7733',
    messageCount: 8,
    lastMessage: 'Mulțumesc, am înțeles cum funcționează comisionul.',
  },
  {
    id: 'conv-2',
    date: '2026-05-12 10:18',
    clientName: 'Client #4012',
    messageCount: 14,
    lastMessage: 'Pot să discut cu un operator uman?',
  },
  {
    id: 'conv-3',
    date: '2026-05-11 17:55',
    clientName: 'Client #9001',
    messageCount: 5,
    lastMessage: 'OK, mulțumesc.',
  },
]
