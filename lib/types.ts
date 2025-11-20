export interface User {
  id: string;
  username: string;
  handle: string;
  avatar?: string;
  email?: string;
}

export interface Bet {
  id: string;
  type: '1v1' | 'Challenge' | 'Prediction' | 'Custom';
  title: string;
  description: string;
  participants: string[];
  wager: number;
  deadline: string;
  verificationMethod: 'Score entry' | 'Video proof' | 'Referee' | 'Sports API';
  status: 'Live' | 'Completed' | 'Pending';
  winner?: string;
  createdAt: string;
  createdBy: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'bet' | 'win' | 'loss';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface BetActivity {
  id: string;
  betId: string;
  type: 'created' | 'joined' | 'completed' | 'comment';
  userId: string;
  message: string;
  timestamp: string;
}

