import React, { useState, useEffect } from 'react';
import { chatbotService } from '../../services/chatbot.service';
import { FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import './ConnectionStatus.css';

const ConnectionStatus = () => {
  const [status, setStatus] = useState({
    connected: false,
    loading: true,
    message: ''
  });

  const testConnection = async () => {
    setStatus({ connected: false, loading: true, message: 'Testing connection...' });
    
    try {
      const result = await chatbotService.testConnection();
      
      if (result.connected) {
        setStatus({
          connected: true,
          loading: false,
          message: 'Backend connected successfully'
        });
      } else {
        setStatus({
          connected: false,
          loading: false,
          message: `Connection failed: ${result.error}`
        });
      }
    } catch (error) {
      setStatus({
        connected: false,
        loading: false,
        message: `Connection error: ${error.message}`
      });
    }
  };

  useEffect(() => {
    testConnection();
    
    // Test every 30 seconds
    const interval = setInterval(testConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="connection-status">
      <div className={`status-indicator ${status.connected ? 'connected' : 'disconnected'}`}>
        {status.loading ? (
          <FaSpinner className="spinning" />
        ) : status.connected ? (
          <FaCheckCircle />
        ) : (
          <FaExclamationCircle />
        )}
      </div>
      <div className="status-details">
        <div className="status-text">
          {status.loading ? 'Checking connection...' : status.message}
        </div>
        <div className="status-actions">
          <button onClick={testConnection} className="btn-test">
            Test Connection
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConnectionStatus;