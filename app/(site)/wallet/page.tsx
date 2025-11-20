'use client';

import { useState } from 'react';
import { mockTransactions } from '@/lib/mockData';
import Modal from '@/components/Modal';
import StatCard from '@/components/StatCard';

export default function WalletPage() {
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Calculate balance from transactions
  const balance = mockTransactions.reduce((acc, t) => acc + t.amount, 0);

  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) return;
    // In a real app, this would process the deposit
    console.log('Deposit:', depositAmount);
    setShowDepositModal(false);
    setDepositAmount('');
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) return;
    // In a real app, this would process the withdrawal
    console.log('Withdraw:', withdrawAmount);
    setShowWithdrawModal(false);
    setWithdrawAmount('');
  };

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'win':
        return 'text-green-400';
      case 'withdraw':
      case 'bet':
      case 'loss':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getTransactionTypeLabel = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'Deposit';
      case 'withdraw':
        return 'Withdrawal';
      case 'bet':
        return 'Bet Placed';
      case 'win':
        return 'Win';
      case 'loss':
        return 'Loss';
      default:
        return type;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">Wallet</h1>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-2">Current Balance</p>
            <p className="text-5xl font-bold text-primary">${balance.toFixed(2)}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowDepositModal(true)}
              className="px-6 py-3 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
            >
              Deposit
            </button>
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="px-6 py-3 border border-gray-700 hover:border-primary text-white font-semibold rounded-lg transition-colors"
            >
              Withdraw
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <StatCard
          label="Total Deposited"
          value={`$${mockTransactions
            .filter((t) => t.type === 'deposit')
            .reduce((acc, t) => acc + Math.abs(t.amount), 0)
            .toFixed(2)}`}
          trend="up"
        />
        <StatCard
          label="Total Withdrawn"
          value={`$${mockTransactions
            .filter((t) => t.type === 'withdraw')
            .reduce((acc, t) => acc + Math.abs(t.amount), 0)
            .toFixed(2)}`}
          trend="down"
        />
        <StatCard
          label="Total Wagered"
          value={`$${mockTransactions
            .filter((t) => t.type === 'bet')
            .reduce((acc, t) => acc + Math.abs(t.amount), 0)
            .toFixed(2)}`}
        />
        <StatCard
          label="Total Won"
          value={`$${mockTransactions
            .filter((t) => t.type === 'win')
            .reduce((acc, t) => acc + t.amount, 0)
            .toFixed(2)}`}
          trend="up"
        />
      </div>

      {/* Transaction History */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Transaction History</h2>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                    Description
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-t border-gray-800 hover:bg-gray-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium">
                        {getTransactionTypeLabel(transaction.type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {transaction.description}
                    </td>
                    <td
                      className={`px-6 py-4 text-sm font-semibold ${getTransactionTypeColor(
                        transaction.type
                      )}`}
                    >
                      {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          transaction.status === 'completed'
                            ? 'bg-green-500/20 text-green-400'
                            : transaction.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payout Methods */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Payout Methods</h2>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 mb-4">
            Add payment methods to deposit and withdraw funds.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border border-gray-800 rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">💳</div>
              <p className="font-semibold">Credit Card</p>
              <p className="text-sm text-gray-400">Add card</p>
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">🏦</div>
              <p className="font-semibold">Bank Account</p>
              <p className="text-sm text-gray-400">Link account</p>
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">📱</div>
              <p className="font-semibold">Digital Wallet</p>
              <p className="text-sm text-gray-400">Connect wallet</p>
            </div>
          </div>
        </div>
      </div>

      {/* Deposit Modal */}
      <Modal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        title="Deposit Funds"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount</label>
            <input
              type="number"
              min="1"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Payment Method</label>
            <select className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
              <option>Credit Card</option>
              <option>Bank Transfer</option>
              <option>Digital Wallet</option>
            </select>
          </div>
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => setShowDepositModal(false)}
              className="flex-1 px-4 py-2 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeposit}
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
            >
              Deposit
            </button>
          </div>
        </div>
      </Modal>

      {/* Withdraw Modal */}
      <Modal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        title="Withdraw Funds"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount</label>
            <input
              type="number"
              min="1"
              max={balance}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
            />
            <p className="text-xs text-gray-400 mt-1">
              Available: ${balance.toFixed(2)}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Payout Method</label>
            <select className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
              <option>Bank Account</option>
              <option>Digital Wallet</option>
            </select>
          </div>
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => setShowWithdrawModal(false)}
              className="flex-1 px-4 py-2 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleWithdraw}
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
            >
              Withdraw
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

