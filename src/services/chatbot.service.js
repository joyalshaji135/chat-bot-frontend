import api from './api';
import { v4 as uuidv4 } from 'uuid';

export const chatbotService = {
  // Send message to chatbot
  sendMessage: async (question, sessionId = null, context = {}) => {
    try {
      console.log('Sending message:', { question, sessionId, context });
      
      const response = await api.post('/chatbot/query', {
        question,
        sessionId: sessionId || uuidv4(),
        context
      });
      
      console.log('Chatbot response:', response);
      return response;
    } catch (error) {
      console.error('Error sending message to chatbot:', error);
      
      // Fallback mock response if backend is down
      if (error.status === 0 || error.status >= 500) {
        console.log('Using fallback response');
        return {
          success: true,
          data: {
            answer: "I'm currently experiencing technical difficulties. This is a fallback response. Your question was: " + question.substring(0, 100),
            confidence: 0.5,
            source: 'fallback',
            suggestedQuestions: [
              'What are your business hours?',
              'How can I contact support?',
              'What payment methods do you accept?'
            ],
            metadata: {
              sessionId: sessionId || uuidv4(),
              category: 'general',
              department: 'support'
            }
          }
        };
      }
      
      throw error;
    }
  },

  // Get conversation history
  getConversationHistory: async (sessionId) => {
    try {
      const response = await api.get(`/chatbot/conversation/${sessionId}`);
      return response;
    } catch (error) {
      console.error('Error fetching conversation:', error);
      
      // Fallback for demo
      return {
        success: true,
        data: {
          sessionId,
          messages: [],
          context: {},
          status: 'active'
        }
      };
    }
  },

  // Escalate conversation
  escalateConversation: async (sessionId, department) => {
    try {
      const response = await api.post('/chatbot/escalate', {
        sessionId,
        department
      });
      return response;
    } catch (error) {
      console.error('Error escalating conversation:', error);
      throw error;
    }
  },

  // Test backend connection
  testConnection: async () => {
    try {
      const response = await api.get('/health');
      return {
        connected: true,
        data: response
      };
    } catch (error) {
      return {
        connected: false,
        error: error.message
      };
    }
  }
};