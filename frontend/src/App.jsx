import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import LoginDemo from './components/LoginDemo';
import AttackSimulator from './components/AttackSimulator';
import CustomCursor from './components/CustomCursor';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', component: Dashboard },
    { id: 'login', label: '🔐 Login Demo', component: LoginDemo },
    { id: 'simulator', label: '⚡ Attack Simulator', component: AttackSimulator }
  ];
  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || Dashboard;

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <CustomCursor />

      {/* Navigation */}
      <nav className="bg-red-900 shadow-md border-b border-red-700">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center h-16">
            <div className="flex items-center mb-2 md:mb-0">
              <h1 className="text-2xl font-bold text-white">🛡️ AuthArmor</h1>
              <span className="ml-2 text-sm text-gray-200">Login Security System</span>
            </div>
            <div className="flex space-x-4">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    activeTab === tab.id ? 'bg-black text-red-500' : 'bg-red-700 text-white hover:bg-red-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;
