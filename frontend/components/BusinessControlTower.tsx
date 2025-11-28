"use client";

import React from 'react';
import { TrendingDown, TrendingUp, AlertTriangle, DollarSign, Activity } from 'lucide-react';

export default function BusinessControlTower() {
    return (
        <div className="space-y-6">
            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Cash Balance" value="₹12,50,000" icon={<DollarSign size={18} />} color="blue" />
                <MetricCard title="Monthly Burn" value="₹1,50,000" icon={<TrendingDown size={18} />} color="red" />
                <MetricCard title="Runway" value="8.3 Months" icon={<Activity size={18} />} color="green" />
                <MetricCard title="Anomalies" value="3 Detected" icon={<AlertTriangle size={18} />} color="yellow" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart Area (Mock) */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Cash Flow Forecast</h3>
                    <div className="h-64 flex items-end space-x-2">
                        {[40, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95, 110].map((h, i) => (
                            <div key={i} className="flex-1 bg-blue-100 rounded-t-md relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-md transition-all duration-500"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    ₹{h * 10000}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-slate-400">
                        <span>Jan</span><span>Dec</span>
                    </div>
                </div>

                {/* Alerts & Actions */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Action Items</h3>
                    <div className="space-y-4">
                        <ActionItem
                            title="Approve Marketing Budget"
                            desc="₹50,000 for Q4 Campaign"
                            priority="high"
                        />
                        <ActionItem
                            title="Review AWS Spend"
                            desc="Spike detected (+15%)"
                            priority="medium"
                        />
                        <ActionItem
                            title="Sign Vendor Contract"
                            desc="TechCorp SaaS Renewal"
                            priority="low"
                        />
                    </div>
                    <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                        View All Actions
                    </button>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        red: 'bg-red-50 text-red-600',
        green: 'bg-green-50 text-green-600',
        yellow: 'bg-yellow-50 text-yellow-600'
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colors[color as keyof typeof colors]}`}>
                {icon}
            </div>
            <div>
                <p className="text-xs text-slate-500 font-medium uppercase">{title}</p>
                <p className="text-lg font-bold text-slate-800">{value}</p>
            </div>
        </div>
    );
}

function ActionItem({ title, desc, priority }: { title: string, desc: string, priority: 'high' | 'medium' | 'low' }) {
    const priorityColors = {
        high: 'border-l-4 border-red-500 bg-red-50',
        medium: 'border-l-4 border-yellow-500 bg-yellow-50',
        low: 'border-l-4 border-blue-500 bg-blue-50'
    };

    return (
        <div className={`p-3 rounded-r-lg ${priorityColors[priority]}`}>
            <h4 className="font-bold text-sm text-slate-800">{title}</h4>
            <p className="text-xs text-slate-600">{desc}</p>
        </div>
    );
}
