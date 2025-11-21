import React, { useState } from 'react';

interface AuthModalProps {
  setUser: (user: { email: string }) => void;
  closeModal: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ setUser, closeModal }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setUser({ email: email.trim() });
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 z-40 flex items-center justify-center p-4"
      onClick={closeModal}
    >
      <div 
        className="bg-brand-secondary rounded-lg w-full max-w-sm p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-brand-text-secondary mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-md bg-brand-primary border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-accent focus:outline-none"
              placeholder="user@example.com"
            />
             <p className="text-xs text-gray-500 mt-2">Use 'admin@example.com' to access the Admin Panel.</p>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-accent hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;