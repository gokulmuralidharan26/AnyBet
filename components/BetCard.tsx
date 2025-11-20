'use client';

import Link from 'next/link';
import { Bet } from '@/lib/types';
import { getUserById } from '@/lib/mockData';

interface BetCardProps {
  bet: Bet;
}

export default function BetCard({ bet }: BetCardProps) {
  const participant1 = getUserById(bet.participants[0]);
  const participant2 = getUserById(bet.participants[1]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Completed':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <Link href={`/bets/${bet.id}`}>
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-primary/50 transition-all cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">{bet.title}</h3>
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">
              {bet.description}
            </p>
          </div>
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
              bet.status
            )}`}
          >
            {bet.status}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-xs font-bold">
                  {participant1?.username.charAt(0) || '?'}
                </span>
              </div>
              <span className="text-gray-300">vs</span>
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <span className="text-secondary text-xs font-bold">
                  {participant2?.username.charAt(0) || '?'}
                </span>
              </div>
            </div>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{bet.type}</span>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-primary">${bet.wager}</div>
            <div className="text-xs text-gray-500">wager</div>
          </div>
        </div>
      </div>
    </Link>
  );
}

