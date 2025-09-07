import React, { useState } from 'react';

const LoginDemo = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password
        })
      });
      
      const data = await response.json();
      if (response.ok) {
        setResult({ success: true, data });
      } else {
        setResult({ success: false, error: data.detail || 'Login failed' });
      }
    } catch (error) {
      setResult({ success: false, error: 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Info */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
              🔐 Secure Login Portal
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Experience our advanced AI-powered authentication system with real-time threat detection and behavioral analysis.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-900/50 backdrop-blur-md p-6 rounded-xl glow-card border border-green-500/30">
              <div className="text-3xl mb-2">🛡️</div>
              <h3 className="text-green-300 font-semibold">AI Protection</h3>
              <p className="text-green-200 text-sm">Advanced threat detection</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-md p-6 rounded-xl glow-card border border-blue-500/30">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="text-blue-300 font-semibold">Real-time</h3>
              <p className="text-blue-200 text-sm">Instant response system</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-md p-6 rounded-xl glow-card border border-purple-500/30">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="text-purple-300 font-semibold">Zero Trust</h3>
              <p className="text-purple-200 text-sm">Every attempt verified</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-md p-6 rounded-xl glow-card border border-yellow-500/30">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="text-yellow-300 font-semibold">Precision</h3>
              <p className="text-yellow-200 text-sm">99.9% accuracy rate</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <div className="bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-2xl glow-card border border-indigo-500/30 p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 pulse-glow">
                  🔐
                </div>
                <h2 className="text-2xl font-bold text-white">Authentication Portal</h2>
                <p className="text-gray-400 mt-2">Protected by AuthArmor AI</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-white placeholder-gray-400"
                      placeholder="Enter your username"
                      required
                    />
                    <div className="absolute right-3 top-3 text-gray-500">
                      👤
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-white placeholder-gray-400"
                      placeholder="Enter your password"
                      required
                    />
                    <div className="absolute right-3 top-3 text-gray-500">
                      🔑
                    </div>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg glow-card"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Authenticating...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <span className="mr-2">🚀</span>
                      Secure Login
                    </div>
                  )}
                </button>
              </form>
              
              {result && (
                <div className={`mt-6 p-4 rounded-lg border backdrop-blur-md ${
                  result.success 
                    ? 'bg-green-900/30 border-green-500/50 glow-card' 
                    : 'bg-red-900/30 border-red-500/50 glow-card'
                }`}>
                  {result.success ? (
                    <div>
                      <h3 className="text-green-300 font-semibold flex items-center">
                        <span className="mr-2">✅</span>
                        Authentication Response
                      </h3>
                      <div className="mt-3 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-green-200">Status:</span>
                          <span className={`font-semibold ${result.data.success ? 'text-green-400' : 'text-red-400'}`}>
                            {result.data.success ? 'SUCCESS' : 'FAILED'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-green-200">Threat Score:</span>
                          <span className={`font-semibold font-mono ${
                            result.data.threat_score > 70 ? 'text-red-400' : 
                            result.data.threat_score > 40 ? 'text-yellow-400' : 'text-green-400'
                          }`}>
                            {result.data.threat_score}/100
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-green-200">Security Action:</span>
                          <span className={`font-semibold ${result.data.blocked ? 'text-red-400' : 'text-green-400'}`}>
                            {result.data.blocked ? 'BLOCKED' : 'ALLOWED'}
                          </span>
                        </div>
                        <div className="mt-3 p-2 bg-gray-800/50 rounded text-xs text-gray-300">
                          <strong>Message:</strong> {result.data.message}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-red-300 font-semibold flex items-center">
                        <span className="mr-2">🚫</span>
                        Access Denied
                      </h3>
                      <p className="mt-2 text-sm text-red-200">{result.error}</p>
                      <div className="mt-3 text-xs text-red-300">
                        Your attempt has been logged and analyzed by our security system.
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              <div className="mt-8 text-center">
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700">
                  <h4 className="text-gray-300 font-semibold mb-2">🧪 Demo Credentials</h4>
                  <div className="space-y-1 text-sm">
                    <div className="text-gray-400">
                      <strong className="text-indigo-400">Valid:</strong> admin / password123
                    </div>
                    <div className="text-gray-400">
                      <strong className="text-red-400">Invalid:</strong> Try any wrong password
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginDemo;