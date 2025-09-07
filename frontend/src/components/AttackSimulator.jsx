import React, { useState } from 'react';

const AttackSimulator = () => {
  const [attackType, setAttackType] = useState('brute_force');
  const [targetUsername, setTargetUsername] = useState('admin');
  const [intensity, setIntensity] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);

  const runAttack = async () => {
    setIsRunning(true);
    setResult(null);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/simulate-attack', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          target_username: targetUsername,
          attack_type: attackType,
          intensity: intensity
        })
      });
      
      const data = await response.json();
      setResult({ success: true, data });
    } catch (error) {
      setResult({ success: false, error: error.message });
    } finally {
      setIsRunning(false);
    }
  };

  const attackTypes = [
    { value: 'brute_force', label: '🔨 Brute Force Attack', description: 'Repeatedly guess passwords' },
    { value: 'credential_stuffing', label: '📋 Credential Stuffing', description: 'Use stolen password lists' },
    { value: 'bot_attack', label: '🤖 Bot Attack', description: 'Automated login attempts' }
  ];

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">⚡ Attack Simulator</h2>
          <p className="text-gray-600 mb-8">Simulate cyber attacks to test AuthArmor's protection capabilities</p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Attack Type</label>
              <div className="space-y-3">
                {attackTypes.map((type) => (
                  <label key={type.value} className="flex items-start cursor-pointer">
                    <input
                      type="radio"
                      name="attackType"
                      value={type.value}
                      checked={attackType === type.value}
                      onChange={(e) => setAttackType(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{type.label}</div>
                      <div className="text-sm text-gray-500">{type.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Username</label>
              <input
                type="text"
                value={targetUsername}
                onChange={(e) => setTargetUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter target username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Attack Intensity: {intensity} attempts
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={intensity}
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Light (5)</span>
                <span>Heavy (50)</span>
              </div>
            </div>
            
            <button
              onClick={runAttack}
              disabled={isRunning}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRunning ? '🔄 Running Attack...' : '🚀 Launch Attack'}
            </button>
          </div>
          
          {result && (
            <div className={`mt-6 p-4 rounded-lg ${result.success ? 'bg-yellow-50 border border-yellow-200' : 'bg-red-50 border border-red-200'}`}>
              {result.success ? (
                <div>
                  <h3 className="text-yellow-800 font-semibold">⚠️ Attack Completed</h3>
                  <p className="mt-2 text-sm text-yellow-700">{result.data.message}</p>
                  <p className="text-xs text-yellow-600 mt-1">Check the Dashboard to see the detected threats!</p>
                </div>
              ) : (
                <div>
                  <h3 className="text-red-800 font-semibold">❌ Attack Failed</h3>
                  <p className="mt-2 text-sm text-red-700">{result.error}</p>
                </div>
              )}
            </div>
          )}
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-blue-800 font-semibold mb-2">🛡️ How AuthArmor Protects</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• <strong>Rate Limiting:</strong> Blocks IPs with too many failed attempts</li>
              <li>• <strong>Anomaly Detection:</strong> Identifies suspicious patterns and timing</li>
              <li>• <strong>Bot Detection:</strong> Catches automated attacks by user agent</li>
              <li>• <strong>Threat Scoring:</strong> Assigns risk scores to each login attempt</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttackSimulator;