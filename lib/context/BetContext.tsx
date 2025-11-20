'use client';

import React, { createContext, useContext, useState } from 'react';
import { Bet } from '../types';
import { mockBets } from '../mockData';

interface BetContextType {
  bets: Bet[];
  addBet: (bet: Bet) => void;
  updateBet: (id: string, updates: Partial<Bet>) => void;
}

const BetContext = createContext<BetContextType | undefined>(undefined);

export function BetProvider({ children }: { children: React.ReactNode }) {
  const [bets, setBets] = useState<Bet[]>(mockBets);

  const addBet = (bet: Bet) => {
    setBets(prev => [bet, ...prev]);
  };

  const updateBet = (id: string, updates: Partial<Bet>) => {
    setBets(prev =>
      prev.map(bet => (bet.id === id ? { ...bet, ...updates } : bet))
    );
  };

  return (
    <BetContext.Provider value={{ bets, addBet, updateBet }}>
      {children}
    </BetContext.Provider>
  );
}

export function useBets() {
  const context = useContext(BetContext);
  if (context === undefined) {
    throw new Error('useBets must be used within a BetProvider');
  }
  return context;
}

