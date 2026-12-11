
export const financialData = [
  { month: 'Jul', revenue: 45000, expenses: 12000 },
  { month: 'Aug', revenue: 80000, expenses: 25000 },
  { month: 'Sep', revenue: 65000, expenses: 18000 },
  { month: 'Oct', revenue: 130000, expenses: 32000 },
  { month: 'Nov', revenue: 155000, expenses: 28000 },
  { month: 'Dec', revenue: 185000, expenses: 42000 },
].map((item) => ({
  ...item,
  profit: item.revenue - item.expenses,
}))


export const upcomingBookings = [
  {
    id: 1,
    name: 'Stride 592',
    type: 'Sports photography',
    date: '2026-12-13',
    time: '5:30 AM',
  },
  {
    id: 2,
    name: 'Birthday Party',
    type: 'Event photography',
    date: '2026-12-19',
    time: '7:00 PM',
  },
  {
    id: 3,
    name: 'Lifestyle Session',
    type: 'Portrait photography',
    date: '2026-12-22',
    time: '4:30 PM',
  },
]

export const equipmentGoals = [
  {
    id: 1,
    name: 'Canon EOS R6 Mark III',
    saved: 270000,
    target: 600000,
  },
  {
    id: 2,
    name: 'MacBook',
    saved: 100000,
    target: 400000,
  },
  {
    id: 3,
    name: 'Lighting Equipment',
    saved: 35000,
    target: 80000,
  },
]

export const recentTransactions = [
  {
    id: 1,
    title: 'Sports photography',
    description: 'Stride 592',
    date: '2026-12-10',
    amount: 25000,
    type: 'income',
  },
  {
    id: 2,
    title: 'Transportation',
    description: 'Travel expense',
    date: '2026-12-09',
    amount: 3500,
    type: 'expense',
  },
  {
    id: 3,
    title: 'Birthday photoshoot',
    description: 'Client payment',
    date: '2026-12-08',
    amount: 40000,
    type: 'income',
  },
  {
    id: 4,
    title: 'Adobe subscription',
    description: 'Software expense',
    date: '2026-12-07',
    amount: 6500,
    type: 'expense',
  },
  {
    id: 5,
    title: 'Lifestyle session',
    description: 'Client deposit',
    date: '2026-12-05',
    amount: 15000,
    type: 'income',
  },
]
