import React from 'react';
import { FaUser, FaRobot, FaInfoCircle, FaCopy, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import { format } from 'date-fns';
import './MessageBubble.css';

const MessageBubble = ({ message, isLatest }) => {
  const { role, content, timestamp, metadata } = message;
  
  const isUser = role === 'user';
  const isSystem = role === 'system';
  const confidence = metadata?.confidence;
  const intent = metadata?.intent;
  
  const formatTime = (date) => {
    return format(new Date(date), 'HH:mm');
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    // Show toast notification (implement toast in parent)
  };
  
  const handleFeedback = (type) => {
    // Implement feedback logic
    console.log(`${type} feedback for message`);
  };
  
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return '#4ade80'; // Green
    if (confidence >= 0.5) return '#fbbf24'; // Yellow
    return '#f87171'; // Red
  };
  
  return (
    <div className={`message-wrapper ${isUser ? 'user' : 'bot'}`}>
      <div className={`message-bubble ${isUser ? 'user-message' : 'bot-message'} ${isSystem ? 'system-message' : ''}`}>
        {/* Message Header */}
        <div className="message-header">
          <div className="message-sender">
            <div className={`sender-icon ${isUser ? 'user-icon' : 'bot-icon'}`}>
              {isUser ? <FaUser /> : isSystem ? <FaInfoCircle /> : <FaRobot />}
            </div>
            <div className="sender-info">
              <span className="sender-name">
                {isUser ? 'You' : isSystem ? 'System' : 'Company Assistant'}
              </span>
              {!isUser && !isSystem && confidence && (
                <div className="confidence-indicator">
                  <div 
                    className="confidence-bar"
                    style={{
                      width: `${confidence * 100}%`,
                      backgroundColor: getConfidenceColor(confidence)
                    }}
                  />
                  <span className="confidence-text">
                    {Math.round(confidence * 100)}% confidence
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="message-actions">
            {!isUser && (
              <>
                <button 
                  className="message-action-btn copy-btn"
                  onClick={handleCopy}
                  title="Copy message"
                >
                  <FaCopy />
                </button>
                <button 
                  className="message-action-btn feedback-btn"
                  onClick={() => handleFeedback('positive')}
                  title="Good response"
                >
                  <FaThumbsUp />
                </button>
                <button 
                  className="message-action-btn feedback-btn"
                  onClick={() => handleFeedback('negative')}
                  title="Poor response"
                >
                  <FaThumbsDown />
                </button>
              </>
            )}
            <span className="message-time">
              {formatTime(timestamp)}
            </span>
          </div>
        </div>
        
        {/* Message Content */}
        <div className="message-content">
          {content}
        </div>
        
        {/* Message Metadata */}
        {metadata && !isUser && (
          <div className="message-metadata">
            {intent && (
              <span className="metadata-tag intent-tag">
                Intent: {intent}
              </span>
            )}
            {metadata.source && (
              <span className="metadata-tag source-tag">
                Source: {metadata.source}
              </span>
            )}
            {metadata.category && (
              <span className="metadata-tag category-tag">
                {metadata.category}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;