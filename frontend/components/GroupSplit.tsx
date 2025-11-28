"use client";

import React from 'react';
import { Users, ArrowRight, CheckCircle } from 'lucide-react';

export default function GroupSplit() {
    const groups = [
        { id: 1, name: "Apartment 4B", members: ["Priya", "Riya", "Amit"], balance: -1200 },
        { id: 2, name: "Goa Trip", members: ["Priya", "Rahul", "Sneha", "Vikram"], balance: 4500 },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Your Groups</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Create Group
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {groups.map((group) => (
                    <div key={group.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="font-bold text-lg text-slate-800">{group.name}</h4>
                                <div className="flex items-center text-slate-500 text-sm mt-1">
                                    <Users size={14} className="mr-1" />
                                    {group.members.join(", ")}
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${group.balance >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {group.balance >= 0 ? `You are owed ₹${group.balance}` : `You owe ₹${Math.abs(group.balance)}`}
                            </span>
                        </div>

                        <div className="border-t border-slate-100 pt-4 mt-4">
                            <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Suggested Settlements</h5>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold mr-3">R</div>
                                        <span>Riya owes you</span>
                                    </div>
                                    <span className="font-bold">₹400</span>
                                </div>
                                {group.balance < 0 && (
                                    <button className="w-full mt-2 flex items-center justify-center py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                                        Settle Up <ArrowRight size={16} className="ml-2" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
