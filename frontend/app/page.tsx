"use client";

import React, { useState } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  Users,
  PieChart,
  Settings,
  Ghost,
  TrendingUp,
  Wallet,
  Building2,
  User
} from 'lucide-react';
import ExpenseModal from '../components/ExpenseModal';
import GroupSplit from '../components/GroupSplit';
import BusinessControlTower from '../components/BusinessControlTower';

export default function Home() {
  const [persona, setPersona] = useState<'individual' | 'business'>('individual');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  const handleAddExpense = () => {
    setIsExpenseModalOpen(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Agentic XP
          </h1>
          <p className="text-xs text-slate-400 mt-1">AI-Powered Expense Tracker</p>
        </div>

        <div className="p-4">
          <div className="flex bg-slate-800 rounded-lg p-1 mb-6">
            <button
              onClick={() => setPersona('individual')}
              className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm transition-all ${persona === 'individual' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              <User size={16} className="mr-2" />
              Individual
            </button>
            <button
              onClick={() => setPersona('business')}
              className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm transition-all ${persona === 'business' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              <Building2 size={16} className="mr-2" />
              Business
            </button>
          </div>

          <nav className="space-y-2">
            <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <NavItem icon={<PlusCircle size={20} />} label="Add Expense" active={activeTab === 'add'} onClick={handleAddExpense} />
            {persona === 'individual' ? (
              <>
                <NavItem icon={<Users size={20} />} label="Groups & Splits" active={activeTab === 'groups'} onClick={() => setActiveTab('groups')} />
                <NavItem icon={<Wallet size={20} />} label="Savings" active={activeTab === 'savings'} onClick={() => setActiveTab('savings')} />
              </>
            ) : (
              <>
                <NavItem icon={<TrendingUp size={20} />} label="Control Tower" active={activeTab === 'control'} onClick={() => setActiveTab('control')} />
                <NavItem icon={<PieChart size={20} />} label="Cash Flow" active={activeTab === 'cashflow'} onClick={() => setActiveTab('cashflow')} />
              </>
            )}
            <NavItem icon={<Ghost size={20} />} label="Ghost Hunter" active={activeTab === 'ghost'} onClick={() => setActiveTab('ghost')} />
            <NavItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              {activeTab === 'dashboard' ? 'Overview' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <p className="text-slate-500">Welcome back, {persona === 'individual' ? 'Priya' : 'TechCorp Inc.'}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white p-2 rounded-full shadow-sm border border-slate-200">
              <span className="w-3 h-3 bg-green-500 rounded-full block"></span>
            </div>
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold">
              {persona === 'individual' ? 'PI' : 'TC'}
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        {activeTab === 'dashboard' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stats Cards */}
              <StatCard title="Total Spend" value="₹45,230" change="+12%" color="blue" />
              <StatCard title={persona === 'individual' ? "Savings Goal" : "Runway"} value={persona === 'individual' ? "₹12,000" : "8.5 Months"} change={persona === 'individual' ? "+5%" : "-2 days"} color="green" />
              <StatCard title="Active Agents" value="7" change="Online" color="purple" />
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                          <LayoutDashboard size={18} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">Uber Ride</p>
                          <p className="text-xs text-slate-500">Today, 10:30 AM</p>
                        </div>
                      </div>
                      <span className="font-semibold text-slate-900">-₹450.00</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agent Insights */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Ghost size={18} className="mr-2 text-purple-500" />
                  Agent Insights
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-sm text-yellow-800">
                    <strong>Ghost Hunter:</strong> Detected duplicate subscription for "Spotify" (₹119).
                  </div>
                  <div className="p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-green-800">
                    <strong>Savings Agent:</strong> You can save ₹2,000 by switching to annual plan for Adobe.
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'groups' && <GroupSplit />}
        {activeTab === 'control' && <BusinessControlTower />}
        {activeTab === 'add' && (
          <div className="flex items-center justify-center h-64 text-slate-400">
            <p>Opening Expense Modal...</p>
          </div>
        )}
      </main>

      <ExpenseModal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} />
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-4 py-3 rounded-lg transition-all ${active ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    >
      <span className="mr-3">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}

function StatCard({ title, value, change, color }: { title: string, value: string, change: string, color: string }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600'
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
        </div>
        <span className={`px-2 py-1 rounded-md text-xs font-bold ${colorClasses[color as keyof typeof colorClasses]}`}>
          {change}
        </span>
      </div>
    </div>
  );
}
