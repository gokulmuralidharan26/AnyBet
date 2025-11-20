import { User, Bet, Transaction, BetActivity } from './types';

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'Alex Johnson',
    handle: '@alexj',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  {
    id: '2',
    username: 'Sarah Chen',
    handle: '@sarahc',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '3',
    username: 'Mike Davis',
    handle: '@miked',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
  },
  {
    id: '4',
    username: 'Emma Wilson',
    handle: '@emmaw',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
  },
];

export const mockBets: Bet[] = [
  {
    id: '1',
    type: '1v1',
    title: 'Lakers vs Warriors Game',
    description: 'First to score 100 points wins. Best of 3 games.',
    participants: ['1', '2'],
    wager: 50,
    deadline: '2024-12-01T20:00:00Z',
    verificationMethod: 'Sports API',
    status: 'Live',
    createdAt: '2024-11-15T10:00:00Z',
    createdBy: '1',
  },
  {
    id: '2',
    type: 'Challenge',
    title: '5K Run Challenge',
    description: 'Complete a 5K run in under 25 minutes. Video proof required.',
    participants: ['2', '3'],
    wager: 30,
    deadline: '2024-11-30T18:00:00Z',
    verificationMethod: 'Video proof',
    status: 'Live',
    createdAt: '2024-11-10T14:00:00Z',
    createdBy: '2',
  },
  {
    id: '3',
    type: 'Prediction',
    title: 'Election Prediction',
    description: 'Predict the winner of the upcoming election.',
    participants: ['1', '3', '4'],
    wager: 25,
    deadline: '2024-12-15T23:59:59Z',
    verificationMethod: 'Score entry',
    status: 'Live',
    createdAt: '2024-11-12T09:00:00Z',
    createdBy: '3',
  },
  {
    id: '4',
    type: '1v1',
    title: 'Chess Match',
    description: 'Best of 3 chess games. Winner takes all.',
    participants: ['1', '4'],
    wager: 40,
    deadline: '2024-11-25T19:00:00Z',
    verificationMethod: 'Referee',
    status: 'Completed',
    winner: '1',
    createdAt: '2024-11-05T11:00:00Z',
    createdBy: '1',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'deposit',
    amount: 200,
    description: 'Initial deposit',
    date: '2024-11-01T10:00:00Z',
    status: 'completed',
  },
  {
    id: '2',
    type: 'bet',
    amount: -50,
    description: 'Lakers vs Warriors Game',
    date: '2024-11-15T10:00:00Z',
    status: 'completed',
  },
  {
    id: '3',
    type: 'win',
    amount: 80,
    description: 'Won: Chess Match',
    date: '2024-11-20T15:00:00Z',
    status: 'completed',
  },
  {
    id: '4',
    type: 'bet',
    amount: -30,
    description: '5K Run Challenge',
    date: '2024-11-10T14:00:00Z',
    status: 'completed',
  },
];

export const mockActivities: BetActivity[] = [
  {
    id: '1',
    betId: '1',
    type: 'created',
    userId: '1',
    message: 'Bet created',
    timestamp: '2024-11-15T10:00:00Z',
  },
  {
    id: '2',
    betId: '1',
    type: 'joined',
    userId: '2',
    message: 'Joined the bet',
    timestamp: '2024-11-15T10:30:00Z',
  },
  {
    id: '3',
    betId: '1',
    type: 'comment',
    userId: '1',
    message: 'Good luck! This is going to be intense.',
    timestamp: '2024-11-15T11:00:00Z',
  },
  {
    id: '4',
    betId: '1',
    type: 'comment',
    userId: '2',
    message: 'Bring it on! 🏀',
    timestamp: '2024-11-15T11:15:00Z',
  },
];

export const getBetById = (id: string): Bet | undefined => {
  return mockBets.find(bet => bet.id === id);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getActivitiesByBetId = (betId: string): BetActivity[] => {
  return mockActivities.filter(activity => activity.betId === betId);
};

