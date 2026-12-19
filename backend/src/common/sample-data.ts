export const SAMPLE_USER = {
  id: 'usr_1',
  name: 'Aleks',
  email: 'aleks@example.com',
  role: 'USER',
  createdAt: '2026-12-19T10:00:00.000Z',
};

export const SAMPLE_HABITS = [
  {
    id: 'hab_1',
    name: 'Poranna medytacja',
    color: '#AD5228',
    reminderTime: '07:00',
    days: [0, 1, 2, 3, 4, 5, 6],
    archived: false,
    createdAt: '2026-12-19T10:00:00.000Z',
    streak: 12,
    completedToday: true,
  },
  {
    id: 'hab_2',
    name: 'Czytanie przez 30 minut',
    color: '#211D17',
    reminderTime: '21:00',
    days: [1, 2, 3, 4, 5],
    archived: false,
    createdAt: '2026-12-19T10:00:00.000Z',
    streak: 5,
    completedToday: false,
  },
];

export const SAMPLE_COMPLETION = {
  id: 'cmp_1',
  habitId: 'hab_1',
  date: '2026-12-19',
  completedAt: '2026-12-19T07:03:00.000Z',
};

export const SAMPLE_FRIENDS = [
  {
    id: 'fr_1',
    name: 'Marta',
    handle: '@marta',
    weeklyProgress: 86,
    streak: 14,
    status: 'accepted',
  },
  {
    id: 'fr_2',
    name: 'Kuba',
    handle: '@kuba',
    weeklyProgress: 78,
    streak: 9,
    status: 'accepted',
  },
];

export const SAMPLE_FRIEND_REQUESTS = [
  {
    id: 'req_1',
    name: 'Ola',
    handle: '@ola',
    status: 'pending',
    createdAt: '2026-12-18T18:00:00.000Z',
  },
];

export const SAMPLE_RANKING = [
  { userId: 'usr_1', name: 'Aleks', weeklyProgress: 91, position: 1 },
  { userId: 'usr_2', name: 'Marta', weeklyProgress: 86, position: 2 },
  { userId: 'usr_3', name: 'Kuba', weeklyProgress: 78, position: 3 },
];

export const SAMPLE_SUBSCRIPTION = {
  id: 'sub_1',
  plan: 'PRO_MONTHLY',
  status: 'active',
  currentPeriodEnd: '2027-01-19T10:00:00.000Z',
  provider: 'stripe',
};

export const SAMPLE_ADMIN_USERS = [
  {
    id: 'usr_1',
    name: 'Aleks',
    email: 'aleks@example.com',
    role: 'USER',
    status: 'active',
    createdAt: '2026-12-19T10:00:00.000Z',
  },
  {
    id: 'usr_2',
    name: 'Marta',
    email: 'marta@example.com',
    role: 'USER',
    status: 'active',
    createdAt: '2026-12-18T10:00:00.000Z',
  },
];

export const SAMPLE_SETTINGS = {
  siteName: 'Nawykly',
  announcement: 'Małe kroki, mocne korzenie.',
  maintenanceMode: false,
  updatedAt: '2026-12-19T10:00:00.000Z',
};
