'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useBets } from '@/lib/context/BetContext';
import { useAuth } from '@/lib/context/AuthContext';
import { getUserById, getActivitiesByBetId } from '@/lib/mockData';
import Modal from '@/components/Modal';

export default function BetDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { bets, updateBet } = useBets();
  const { user } = useAuth();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedWinner, setSelectedWinner] = useState('');
  const [commentInput, setCommentInput] = useState('');

  const bet = bets.find((b) => b.id === params.id);

  if (!bet) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Bet not found</p>
        <button
          onClick={() => router.push('/bets')}
          className="text-primary hover:text-primary/80"
        >
          Back to Bets →
        </button>
      </div>
    );
  }

  const participants = bet.participants.map((id) => getUserById(id));
  const creator = getUserById(bet.createdBy);
  const activities = getActivitiesByBetId(bet.id);
  const isParticipant = user && bet.participants.includes(user.id);

  const handleSubmitResult = () => {
    if (!selectedWinner) return;
    updateBet(bet.id, {
      status: 'Completed',
      winner: selectedWinner,
    });
    setShowSubmitModal(false);
    setSelectedWinner('');
  };

  const handleAddComment = () => {
    if (!commentInput.trim() || !user) return;
    // In a real app, this would add to activities
    setCommentInput('');
  };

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
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <span
              className={`px-4 py-1 text-sm font-medium rounded-full border ${getStatusColor(
                bet.status
              )}`}
            >
              {bet.status}
            </span>
            <span className="text-sm text-gray-400">{bet.type}</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">{bet.title}</h1>
          <p className="text-gray-400 mb-6">{bet.description}</p>
        </div>
      </div>

      {/* Participants & Wager */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm text-gray-400 mb-4">Participants</h3>
            <div className="flex items-center space-x-4">
              {participants.map((participant, idx) => (
                <div key={participant?.id || idx} className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-lg font-bold">
                      {participant?.username.charAt(0) || '?'}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{participant?.username || 'Unknown'}</p>
                    <p className="text-sm text-gray-400">{participant?.handle || ''}</p>
                  </div>
                  {bet.status === 'Completed' && bet.winner === participant?.id && (
                    <span className="ml-2 px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                      Winner
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm text-gray-400 mb-4">Wager</h3>
            <div className="text-3xl font-bold text-primary">${bet.wager}</div>
            <p className="text-sm text-gray-500 mt-2">per participant</p>
          </div>
        </div>
      </div>

      {/* Bet Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Verification Method</h3>
          <p className="font-semibold">{bet.verificationMethod}</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Deadline</h3>
          <p className="font-semibold">
            {new Date(bet.deadline).toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Created By</h3>
          <p className="font-semibold">{creator?.username || 'Unknown'}</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Created At</h3>
          <p className="font-semibold">
            {new Date(bet.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Actions */}
      {bet.status === 'Live' && (
        <div className="flex gap-4">
          <button
            onClick={() => setShowInviteModal(true)}
            className="px-6 py-3 border border-gray-700 hover:border-primary text-white font-semibold rounded-lg transition-colors"
          >
            Invite Others to Bet
          </button>
          {isParticipant && (
            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-6 py-3 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
            >
              Submit Result
            </button>
          )}
        </div>
      )}

      {/* Activity Timeline */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-6">Activity</h3>
        <div className="space-y-4">
          {activities.map((activity) => {
            const activityUser = getUserById(activity.userId);
            return (
              <div key={activity.id} className="flex items-start space-x-4 pb-4 border-b border-gray-800 last:border-0">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary text-sm font-bold">
                    {activityUser?.username.charAt(0) || '?'}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold">{activityUser?.username || 'Unknown'}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(activity.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-gray-300">{activity.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">Comments</h3>
        {user ? (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddComment();
                  }
                }}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
              />
              <button
                onClick={handleAddComment}
                className="px-6 py-2 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
              >
                Post
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">
            <a href="/auth" className="text-primary hover:text-primary/80">
              Sign in
            </a>{' '}
            to comment
          </p>
        )}
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Invite Others to Bet"
      >
        <div className="space-y-4">
          <p className="text-gray-300">
            Share this bet with others using the link below:
          </p>
          <div className="bg-gray-800 rounded-lg p-4">
            <code className="text-sm text-primary break-all">
              {typeof window !== 'undefined' ? window.location.href : ''}
            </code>
          </div>
          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            Copy Link
          </button>
        </div>
      </Modal>

      {/* Submit Result Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title="Submit Result"
      >
        <div className="space-y-4">
          <p className="text-gray-300 mb-4">Select the winner:</p>
          <div className="space-y-2">
            {participants.map((participant) => (
              <button
                key={participant?.id}
                onClick={() => setSelectedWinner(participant?.id || '')}
                className={`w-full p-4 rounded-lg border transition-all text-left ${
                  selectedWinner === participant?.id
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                <p className="font-semibold">{participant?.username || 'Unknown'}</p>
                <p className="text-sm text-gray-400">{participant?.handle || ''}</p>
              </button>
            ))}
          </div>
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="flex-1 px-4 py-2 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitResult}
              disabled={!selectedWinner}
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

