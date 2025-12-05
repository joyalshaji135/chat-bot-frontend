import React, { useRef, useEffect } from 'react';
import MessageBubble from '../MessageBubble/MessageBubble';
import ChatInput from '../ChatInput/ChatInput';
import SuggestedQuestions from '../SuggestedQuestions/SuggestedQuestions';
import { FaRobot, FaUser, FaSync, FaPaperPlane } from 'react-icons/fa';
import './ChatContainer.css';

const ChatContainer = ({ 
  messages, 
  onSendMessage, 
  isLoading, 
  suggestedQuestions,
  onSuggestedQuestionClick,
  sessionId 
}) => {
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (message) => {
    onSendMessage(message);
  };

  const handleQuickReply = (question) => {
    onSuggestedQuestionClick(question);
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      // Implement clear chat logic
      console.log('Clear chat');
    }
  };

  return (
    <div className="chat-container">
      {/* Chat Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-header-avatar">
            <FaRobot />
          </div>
          <div className="chat-header-text">
            <h2 className="chat-title">Company Assistant</h2>
            <p className="chat-subtitle">
              {isLoading ? 'Typing...' : 'Online • Ready to help'}
            </p>
          </div>
        </div>
        <div className="chat-header-actions">
          <button 
            className="chat-action-btn" 
            onClick={handleClearChat}
            title="Clear chat"
          >
            <FaSync />
          </button>
          <div className="session-info">
            <span className="session-label">Session:</span>
            <span className="session-id">{sessionId?.substring(0, 8)}...</span>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="messages-container" ref={chatContainerRef}>
        {messages.length === 0 ? (
          <div className="empty-chat-state">
            <div className="empty-chat-icon">
              <FaRobot />
            </div>
            <h3 className="empty-chat-title">Welcome to Company Assistant</h3>
            <p className="empty-chat-description">
              Ask me anything about our products, services, policies, or support.
              I'm here to help 24/7!
            </p>
            {suggestedQuestions && suggestedQuestions.length > 0 && (
              <SuggestedQuestions 
                questions={suggestedQuestions}
                onQuestionClick={handleQuickReply}
              />
            )}
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                message={message}
                isLatest={index === messages.length - 1}
              />
            ))}
            {isLoading && (
              <div className="typing-indicator">
                <div className="typing-dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
                <span className="typing-text">Assistant is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Suggested Questions (when messages exist) */}
      {messages.length > 0 && suggestedQuestions && suggestedQuestions.length > 0 && (
        <div className="suggested-questions-container">
          <SuggestedQuestions 
            questions={suggestedQuestions}
            onQuestionClick={handleQuickReply}
          />
        </div>
      )}

      {/* Chat Input */}
      <div className="chat-input-container">
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isLoading}
          placeholder="Type your question here..."
        />
      </div>
    </div>
  );
};

export default ChatContainer;