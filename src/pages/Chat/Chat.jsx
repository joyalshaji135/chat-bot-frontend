import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-hot-toast';
import { chatbotService } from '../../services/chatbot.service';
import ChatContainer from '../../components/chat/ChatContainer/ChatContainer';
import ConnectionStatus from '../../components/common/ConnectionStatus';
import './Chat.css';

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [suggestedQuestions, setSuggestedQuestions] = useState([
    'What are your business hours?',
    'How can I contact customer support?',
    'What payment methods do you accept?',
    'Do you offer refunds?',
    'How do I reset my password?',
    'What are your shipping policies?'
  ]);
  const [backendConnected, setBackendConnected] = useState(false);

  useEffect(() => {
    // Check backend connection
    checkBackendConnection();
    
    // Initialize session
    const storedSessionId = localStorage.getItem('chat_session_id');
    if (storedSessionId) {
      setSessionId(storedSessionId);
      loadConversationHistory(storedSessionId);
    } else {
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
      localStorage.setItem('chat_session_id', newSessionId);
    }
  }, []);

  const checkBackendConnection = async () => {
    const result = await chatbotService.testConnection();
    setBackendConnected(result.connected);
    
    if (!result.connected) {
      toast.error('Backend is not connected. Using demo mode.', {
        duration: 5000,
      });
    }
  };

  const loadConversationHistory = async (sid) => {
    try {
      const response = await chatbotService.getConversationHistory(sid);
      if (response.success && response.data.messages) {
        setMessages(response.data.messages);
      }
    } catch (error) {
      console.log('No previous conversation found');
    }
  };

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // Add user message to UI immediately
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Send to backend API
      const response = await chatbotService.sendMessage(message, sessionId);
      
      if (response.success) {
        // Add bot response to UI
        const botMessage = {
          role: 'assistant',
          content: response.data.answer,
          timestamp: new Date().toISOString(),
          metadata: {
            confidence: response.data.confidence,
            source: response.data.source,
            ...response.data.metadata
          }
        };

        setMessages(prev => [...prev, botMessage]);
        
        // Update suggested questions if provided
        if (response.data.suggestedQuestions) {
          setSuggestedQuestions(response.data.suggestedQuestions);
        }

        // Show confidence indicator
        if (response.data.confidence < 0.7) {
          toast('Response confidence is low. Consider asking differently.', {
            icon: '⚠️',
          });
        }
        
        toast.success('Response received');
      } else {
        throw new Error(response.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage = {
        role: 'assistant',
        content: backendConnected 
          ? 'Sorry, I encountered an error. Please try again.'
          : 'Backend is not connected. This is a demo response. Connect your backend for full functionality.',
        timestamp: new Date().toISOString(),
        metadata: { isError: true }
      };

      setMessages(prev => [...prev, errorMessage]);
      
      if (backendConnected) {
        toast.error('Failed to send message. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuestionClick = (question) => {
    handleSendMessage(question);
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      setMessages([]);
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
      localStorage.setItem('chat_session_id', newSessionId);
      toast.success('Chat cleared successfully');
    }
  };

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <h1 className="page-title">AI Assistant</h1>
        <p className="page-subtitle">
          Ask questions about our company, products, services, or policies
        </p>
        <ConnectionStatus />
      </div>
      
      <div className="chat-page-content">
        <ChatContainer
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          suggestedQuestions={suggestedQuestions}
          onSuggestedQuestionClick={handleSuggestedQuestionClick}
          sessionId={sessionId}
          onClearChat={handleClearChat}
        />
      </div>
    </div>
  );
};

export default ChatPage;