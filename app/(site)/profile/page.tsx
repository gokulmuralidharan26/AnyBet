'use client';

import { useAuth } from '@/lib/context/AuthContext';
import { useBets } from '@/lib/context/BetContext';
import { getUserById } from '@/lib/mockData';
import BetCard from '@/components/BetCard';
import StatCard from '@/components/StatCard';

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();
  const { bets } = useBets();

  if (!isAuthenticated || !user) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Please sign in to view your profile</p>
        <a href="/auth" className="text-primary hover:text-primary/80">
          Sign In →
        </a>
      </div>
    );
  }

  // Get user's bets
  const userBets = bets.filter(
    (bet) => bet.participants.includes(user.id) || bet.createdBy === user.id
  );

  // Calculate stats
  const wins = bets.filter(
    (bet) => bet.status === 'Completed' && bet.winner === user.id
  ).length;
  const losses = bets.filter(
    (bet) =>
      bet.status === 'Completed' &&
      bet.winner &&
      bet.participants.includes(user.id) &&
      bet.winner !== user.id
  ).length;
  const totalWagered = userBets
    .filter((bet) => bet.participants.includes(user.id))
    .reduce((acc, bet) => acc + bet.wager, 0);

  // Calculate current streak (mock data)
  const currentStreak = 3;

  // Get people user has bet with
  const betWithUsers = new Set<string>();
  userBets.forEach((bet) => {
    bet.participants.forEach((id) => {
      if (id !== user.id) {
        betWithUsers.add(id);
      }
    });
  });
  const betWithList = Array.from(betWithUsers)
    .map((id) => getUserById(id))
    .filter((user): user is NonNullable<typeof user> => user !== undefined);

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
        <div className="flex items-start space-x-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary text-4xl font-bold">
              {user.username.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
            <p className="text-gray-400 mb-4">{user.handle}</p>
            {user.email && (
              <p className="text-sm text-gray-500">{user.email}</p>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <StatCard label="Wins" value={wins} trend="up" />
        <StatCard label="Losses" value={losses} trend="down" />
        <StatCard label="Total Wagered" value={`$${totalWagered}`} />
        <StatCard label="Current Streak" value={currentStreak} trend="up" />
      </div>

      {/* Recent Bets */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Recent Bets</h2>
        {userBets.length === 0 ? (
          <div className="text-center py-12 bg-gray-900/50 border border-gray-800 rounded-xl">
            <p className="text-gray-400 mb-4">No bets yet</p>
            <a
              href="/bets/new"
              className="text-primary hover:text-primary/80"
            >
              Create your first bet →
            </a>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userBets.slice(0, 6).map((bet) => (
              <BetCard key={bet.id} bet={bet} />
            ))}
          </div>
        )}
      </div>

      {/* People You Bet With */}
      <div>
        <h2 className="text-2xl font-bold mb-6">People You Bet With</h2>
        {betWithList.length === 0 ? (
          <div className="text-center py-12 bg-gray-900/50 border border-gray-800 rounded-xl">
            <p className="text-gray-400">No betting partners yet</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-4">
            {betWithList.map((betUser) => (
              <div
                key={betUser.id}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary text-xl font-bold">
                    {betUser.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <p className="font-semibold mb-1">{betUser.username}</p>
                <p className="text-sm text-gray-400">{betUser.handle}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

