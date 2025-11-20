'use client';

import Link from 'next/link';
import BetCard from '@/components/BetCard';
import { mockBets } from '@/lib/mockData';

export default function HomePage() {
  const featuredBets = mockBets.slice(0, 3);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          AnyBet
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Create and join peer-to-peer bets with friends and the community.
          Challenge accepted.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Link
            href="/bets/new"
            className="px-8 py-3 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/auth"
            className="px-8 py-3 border border-gray-700 hover:border-primary text-white font-semibold rounded-lg transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Create a Bet</h3>
            <p className="text-gray-400">
              Set up your bet with participants, wager amount, and verification
              method.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-secondary">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Invite Participants</h3>
            <p className="text-gray-400">
              Share your bet with friends or make it public for anyone to join.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Verify & Win</h3>
            <p className="text-gray-400">
              Submit proof, verify results, and winners get paid automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Live Bets Preview */}
      <section className="py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold">Live Bets</h2>
          <Link
            href="/bets"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredBets.map((bet) => (
            <BetCard key={bet.id} bet={bet} />
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 text-center">
        <h2 className="text-4xl font-bold mb-8">Trusted by Thousands</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              &ldquo;AnyBet makes betting with friends so easy. The verification
              system is solid.&rdquo;
            </p>
            <p className="text-sm text-gray-500">— Alex J.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              &ldquo;I love the variety of bet types. From sports to challenges,
              everything is covered.&rdquo;
            </p>
            <p className="text-sm text-gray-500">— Sarah C.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              &ldquo;The UI is clean and the process is straightforward. Highly
              recommend!&rdquo;
            </p>
            <p className="text-sm text-gray-500">— Mike D.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 mt-20">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">AnyBet</h3>
            <p className="text-gray-400 text-sm">
              Peer-to-peer betting platform for friends and communities.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/bets" className="hover:text-primary">
                  Browse Bets
                </Link>
              </li>
              <li>
                <Link href="/bets/new" className="hover:text-primary">
                  Create Bet
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/profile" className="hover:text-primary">
                  Profile
                </Link>
              </li>
              <li>
                <Link href="/wallet" className="hover:text-primary">
                  Wallet
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-primary">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© 2024 AnyBet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

