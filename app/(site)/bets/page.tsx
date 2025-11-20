'use client';

import { useState } from 'react';
import Link from 'next/link';
import BetCard from '@/components/BetCard';
import FilterTabs from '@/components/FilterTabs';
import { useBets } from '@/lib/context/BetContext';

const filters = ['All', 'Friends', 'Global', 'Sports', 'Custom'];

export default function BetsPage() {
  const { bets } = useBets();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredBets = bets.filter((bet) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Sports') return bet.type === '1v1' || bet.type === 'Challenge';
    if (activeFilter === 'Custom') return bet.type === 'Custom';
    return true; // Friends and Global would need user context
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Live Bets</h1>
        <Link
          href="/bets/new"
          className="px-6 py-3 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
        >
          Create Bet
        </Link>
      </div>

      <FilterTabs
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {filteredBets.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg mb-4">No bets found</p>
          <Link
            href="/bets/new"
            className="text-primary hover:text-primary/80"
          >
            Create the first bet →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBets.map((bet) => (
            <BetCard key={bet.id} bet={bet} />
          ))}
        </div>
      )}
    </div>
  );
}

