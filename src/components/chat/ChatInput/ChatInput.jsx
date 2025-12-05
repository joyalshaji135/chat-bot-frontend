import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaMicrophone, FaImage, FaSmile, FaKeyboard } from 'react-icons/fa';
import './ChatInput.css';

const ChatInput = ({ onSendMessage, disabled, placeholder }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  const toggleRecording = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Speech recognition is not supported in your browser');
      return;
    }
    
    setIsRecording(!isRecording);
    // Implement speech recognition logic here
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'clear':
        setMessage('');
        break;
      case 'paste':
        navigator.clipboard.readText().then(text => {
          setMessage(prev => prev + text);
        });
        break;
      default:
        break;
    }
  };

  return (
    <form className="chat-input-form" onSubmit={handleSubmit}>
      <div className="input-container">
        {/* Quick Action Buttons */}
        <div className="quick-action-buttons">
          <button 
            type="button" 
            className="quick-action-btn"
            onClick={() => handleQuickAction('clear')}
            disabled={disabled || !message}
            title="Clear"
          >
            <FaKeyboard />
          </button>
        </div>
        
        {/* Text Input */}
        <div className="text-input-wrapper">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            placeholder={placeholder || "Type your message..."}
            disabled={disabled}
            className="chat-textarea"
            rows="1"
          />
          
          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              type="button" 
              className={`action-btn ${isRecording ? 'recording' : ''}`}
              onClick={toggleRecording}
              disabled={disabled}
              title={isRecording ? 'Stop recording' : 'Start voice input'}
            >
              <FaMicrophone />
              {isRecording && <span className="recording-indicator"></span>}
            </button>
            
            <button 
              type="button" 
              className="action-btn"
              disabled={disabled}
              title="Insert emoji"
            >
              <FaSmile />
            </button>
            
            <button 
              type="button" 
              className="action-btn"
              disabled={disabled}
              title="Attach file"
            >
              <FaImage />
            </button>
          </div>
        </div>
        
        {/* Send Button */}
        <button
          type="submit"
          disabled={disabled || !message.trim()}
          className="send-button"
          title="Send message"
        >
          <FaPaperPlane />
        </button>
      </div>
      
      {/* Character Counter */}
      <div className="input-footer">
        <div className="character-counter">
          <span className={`counter ${message.length > 500 ? 'warning' : ''}`}>
            {message.length}/500
          </span>
        </div>
        <div className="input-hints">
          <span className="hint">Press Enter to send, Shift+Enter for new line</span>
        </div>
      </div>
    </form>
  );
};

export default ChatInput;