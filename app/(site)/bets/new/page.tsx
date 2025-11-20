'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBets } from '@/lib/context/BetContext';
import { useAuth } from '@/lib/context/AuthContext';
import { Bet } from '@/lib/types';

const betTypes: Bet['type'][] = ['1v1', 'Challenge', 'Prediction', 'Custom'];
const verificationMethods = [
  'Score entry',
  'Video proof',
  'Referee',
  'Sports API',
];

export default function CreateBetPage() {
  const router = useRouter();
  const { addBet } = useBets();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    type: '1v1' as Bet['type'],
    title: '',
    description: '',
    participants: [] as string[],
    participantInput: '',
    wager: '',
    deadline: '',
    verificationMethod: 'Score entry' as Bet['verificationMethod'],
  });

  const handleAddParticipant = () => {
    if (
      formData.participantInput.trim() &&
      !formData.participants.includes(formData.participantInput.trim())
    ) {
      setFormData({
        ...formData,
        participants: [...formData.participants, formData.participantInput.trim()],
        participantInput: '',
      });
    }
  };

  const handleRemoveParticipant = (participant: string) => {
    setFormData({
      ...formData,
      participants: formData.participants.filter((p) => p !== participant),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push('/auth');
      return;
    }

    const newBet: Bet = {
      id: Date.now().toString(),
      type: formData.type,
      title: formData.title,
      description: formData.description,
      participants: formData.participants,
      wager: parseFloat(formData.wager),
      deadline: new Date(formData.deadline).toISOString(),
      verificationMethod: formData.verificationMethod,
      status: 'Live',
      createdAt: new Date().toISOString(),
      createdBy: user.id,
    };

    addBet(newBet);
    console.log('Bet created:', newBet);
    router.push('/bets');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Create New Bet</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Bet Type */}
            <div>
              <label className="block text-sm font-medium mb-3">
                Bet Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {betTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, type })}
                    className={`p-4 rounded-lg border transition-all ${
                      formData.type === type
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
                placeholder="e.g., Lakers vs Warriors Game"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
                placeholder="Describe the bet rules and conditions..."
              />
            </div>

            {/* Participants */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Participants
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={formData.participantInput}
                  onChange={(e) =>
                    setFormData({ ...formData, participantInput: e.target.value })
                  }
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddParticipant();
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Enter participant username"
                />
                <button
                  type="button"
                  onClick={handleAddParticipant}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.participants.map((participant) => (
                  <span
                    key={participant}
                    className="px-3 py-1 bg-primary/20 text-primary rounded-full flex items-center gap-2"
                  >
                    {participant}
                    <button
                      type="button"
                      onClick={() => handleRemoveParticipant(participant)}
                      className="hover:text-primary/80"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Wager */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Wager Amount ($)
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.wager}
                onChange={(e) =>
                  setFormData({ ...formData, wager: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
                placeholder="50"
              />
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-sm font-medium mb-2">Deadline</label>
              <input
                type="datetime-local"
                required
                value={formData.deadline}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            {/* Verification Method */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Verification Method
              </label>
              <select
                value={formData.verificationMethod}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    verificationMethod: e.target.value as Bet['verificationMethod'],
                  })
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
              >
                {verificationMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary hover:bg-primary/80 text-black font-semibold rounded-lg transition-colors"
            >
              Create Bet
            </button>
          </form>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Preview</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-400">Type</p>
                  <p className="font-medium">{formData.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Title</p>
                  <p className="font-medium">
                    {formData.title || 'Enter title...'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Wager</p>
                  <p className="font-medium text-primary">
                    ${formData.wager || '0'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Participants</p>
                  <p className="font-medium">
                    {formData.participants.length > 0
                      ? formData.participants.join(', ')
                      : 'None added'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Verification</p>
                  <p className="font-medium">{formData.verificationMethod}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

