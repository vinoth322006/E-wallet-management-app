import React, { useState } from 'react';

const ConnectionTest = () => {
    const [testResult, setTestResult] = useState('');
    const [testing, setTesting] = useState(false);

    const testConnection = async () => {
        setTesting(true);
        setTestResult('Testing connection...');
        
        try {
            console.log('🔍 Testing backend connection...');
            
            // Test basic connectivity
            const response = await fetch('https://8080-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: 'test@example.com',
                    password: 'test123'
                })
            });
            
            console.log('📡 Response status:', response.status);
            console.log('📡 Response headers:', response.headers);
            
            const data = await response.text();
            console.log('📡 Response data:', data);
            
            if (response.ok) {
                setTestResult(`✅ Backend is reachable! Status: ${response.status}`);
            } else {
                setTestResult(`⚠️ Backend responded with status: ${response.status}. This is expected for invalid credentials, but shows the backend is running.`);
            }
        } catch (error) {
            console.error('❌ Connection test failed:', error);
            setTestResult(`❌ Connection failed: ${error.message}`);
        } finally {
            setTesting(false);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px', borderRadius: '8px' }}>
            <h3>🔧 Backend Connection Test</h3>
            <button 
                onClick={testConnection} 
                disabled={testing}
                style={{
                    padding: '10px 20px',
                    backgroundColor: testing ? '#ccc' : '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: testing ? 'not-allowed' : 'pointer'
                }}
            >
                {testing ? 'Testing...' : 'Test Backend Connection'}
            </button>
            
            {testResult && (
                <div style={{ 
                    marginTop: '15px', 
                    padding: '10px', 
                    backgroundColor: '#f8f9fa', 
                    border: '1px solid #dee2e6',
                    borderRadius: '4px',
                    fontFamily: 'monospace'
                }}>
                    {testResult}
                </div>
            )}
            
            <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
                <p><strong>Backend URL:</strong> https://8080-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io</p>
                <p><strong>Frontend URL:</strong> https://8081-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io</p>
                <p>Check the browser console for detailed logs.</p>
            </div>
        </div>
    );
};

export default ConnectionTest;