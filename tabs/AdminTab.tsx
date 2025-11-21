import React, { useState } from 'react';
import type { PayoutDetails } from '../types';

interface AdminTabProps {
  totalAdsWatched: number;
  payoutDetails: PayoutDetails;
  setPayoutDetails: (details: PayoutDetails) => void;
}

const AdminTab: React.FC<AdminTabProps> = ({ totalAdsWatched, payoutDetails, setPayoutDetails }) => {
  const [localDetails, setLocalDetails] = useState(payoutDetails);
  const [showSuccess, setShowSuccess] = useState(false);

  const revenuePerAd = 0.01; // $0.01 per ad view
  const estimatedRevenue = totalAdsWatched * revenuePerAd;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, section: 'bank' | 'paypal') => {
    const { name, value } = e.target;
    setLocalDetails(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value
      }
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPayoutDetails(localDetails);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Admin Panel</h2>
      
      {/* Revenue Dashboard */}
      <div className="bg-brand-secondary p-8 rounded-lg mb-8">
        <h3 className="text-xl font-bold text-brand-accent-secondary mb-4">Revenue Dashboard</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-brand-primary p-6 rounded-md text-center">
            <p className="text-sm text-brand-text-secondary">Total Ads Watched</p>
            <p className="text-4xl font-bold text-white">{totalAdsWatched}</p>
          </div>
          <div className="bg-brand-primary p-6 rounded-md text-center">
            <p className="text-sm text-brand-text-secondary">Estimated Revenue</p>
            <p className="text-4xl font-bold text-brand-highlight">${estimatedRevenue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Payout Settings */}
      <div className="bg-brand-secondary p-8 rounded-lg">
        <h3 className="text-xl font-bold text-brand-accent-secondary mb-4">Payout Settings</h3>
        <p className="text-brand-text-secondary mb-6">Enter your account details to receive earnings.</p>
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Bank Account */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 border-b border-gray-700 pb-2">Bank Account</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-brand-text-secondary mb-1">Account Holder Name</label>
                  <input type="text" name="accountHolder" value={localDetails.bank.accountHolder} onChange={(e) => handleInputChange(e, 'bank')} className="w-full px-3 py-2 rounded bg-brand-primary border border-gray-600 focus:ring-brand-accent focus:outline-none"/>
                </div>
                <div>
                  <label className="block text-sm text-brand-text-secondary mb-1">IBAN</label>
                  <input type="text" name="iban" value={localDetails.bank.iban} onChange={(e) => handleInputChange(e, 'bank')} className="w-full px-3 py-2 rounded bg-brand-primary border border-gray-600 focus:ring-brand-accent focus:outline-none"/>
                </div>
                <div>
                  <label className="block text-sm text-brand-text-secondary mb-1">SWIFT / BIC Code</label>
                  <input type="text" name="swift" value={localDetails.bank.swift} onChange={(e) => handleInputChange(e, 'bank')} className="w-full px-3 py-2 rounded bg-brand-primary border border-gray-600 focus:ring-brand-accent focus:outline-none"/>
                </div>
              </div>
            </div>

            {/* PayPal Account */}
            <div>
               <h4 className="text-lg font-semibold text-white mb-4 border-b border-gray-700 pb-2">PayPal Account</h4>
               <div className="space-y-4">
                <div>
                  <label className="block text-sm text-brand-text-secondary mb-1">PayPal Email</label>
                  <input type="email" name="email" value={localDetails.paypal.email} onChange={(e) => handleInputChange(e, 'paypal')} className="w-full px-3 py-2 rounded bg-brand-primary border border-gray-600 focus:ring-brand-accent focus:outline-none"/>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-end items-center">
            {showSuccess && <span className="text-green-400 mr-4">Settings saved successfully!</span>}
            <button type="submit" className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-md transition-colors">
              Save Payout Info
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminTab;
