"use client";

import React, { useState } from 'react';
import { X, Camera, Mic, Upload, Check } from 'lucide-react';

interface ExpenseModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ExpenseModal({ isOpen, onClose }: ExpenseModalProps) {
    const [mode, setMode] = useState<'manual' | 'scan' | 'voice'>('manual');
    const [amount, setAmount] = useState('');
    const [merchant, setMerchant] = useState('');
    const [processing, setProcessing] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setProcessing(false);
            onClose();
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl transform transition-all">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800">Add Expense</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>

                {/* Mode Selection */}
                <div className="flex space-x-2 mb-6">
                    <button
                        onClick={() => setMode('manual')}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'manual' ? 'bg-blue-100 text-blue-700' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                    >
                        Manual
                    </button>
                    <button
                        onClick={() => setMode('scan')}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'scan' ? 'bg-blue-100 text-blue-700' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                    >
                        <Camera size={16} className="inline mr-1" /> Scan
                    </button>
                    <button
                        onClick={() => setMode('voice')}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'voice' ? 'bg-blue-100 text-blue-700' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                    >
                        <Mic size={16} className="inline mr-1" /> Voice
                    </button>
                </div>

                {mode === 'manual' && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Merchant</label>
                            <input
                                type="text"
                                value={merchant}
                                onChange={(e) => setMerchant(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                                placeholder="e.g. Starbucks"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center"
                        >
                            {processing ? 'Processing...' : 'Add Expense'}
                        </button>
                    </form>
                )}

                {mode === 'scan' && (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 transition-colors cursor-pointer">
                        <Upload size={48} className="mx-auto text-slate-300 mb-4" />
                        <p className="text-slate-600 font-medium">Upload Receipt</p>
                        <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 5MB</p>
                    </div>
                )}

                {mode === 'voice' && (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                            <Mic size={32} className="text-red-500" />
                        </div>
                        <p className="text-slate-800 font-medium">Listening...</p>
                        <p className="text-sm text-slate-500 mt-2">"Spent 500 rupees at McDonald's"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
