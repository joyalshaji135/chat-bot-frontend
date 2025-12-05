import api from './api';

export const enquiryService = {
  createEnquiry: async (enquiryData) => {
    try {
      if (import.meta.env.MODE === 'development') {
        // Mock response for development
        await new Promise(resolve => setTimeout(resolve, 1000));
        return {
          success: true,
          data: {
            ...enquiryData,
            _id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true
          }
        };
      }
      
      const response = await api.post('/enquiries', enquiryData);
      return response;
    } catch (error) {
      console.error('Error creating enquiry:', error);
      throw error;
    }
  },

  searchEnquiries: async (params = {}) => {
    try {
      if (import.meta.env.MODE === 'development') {
        // Mock data for development
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockEnquiries = [
          {
            _id: '1',
            category: 'products',
            question: 'What are the specifications of your flagship product?',
            answer: 'Our flagship product features include high-performance processor, 8GB RAM, 256GB SSD storage, and comprehensive warranty.',
            tags: ['specifications', 'features'],
            department: 'sales',
            confidenceScore: 0.95,
            isActive: true,
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-15T10:30:00.000Z'
          },
          {
            _id: '2',
            category: 'support',
            question: 'How do I reset my account password?',
            answer: 'To reset your password, go to the login page and click "Forgot Password". Enter your email and follow the instructions sent to you.',
            tags: ['password', 'account', 'security'],
            department: 'technical',
            confidenceScore: 0.98,
            isActive: true,
            createdAt: '2024-01-14T15:45:00.000Z',
            updatedAt: '2024-01-14T15:45:00.000Z'
          },
          {
            _id: '3',
            category: 'billing',
            question: 'What payment methods do you accept?',
            answer: 'We accept credit cards (Visa, MasterCard, American Express), PayPal, bank transfers, and purchase orders for enterprise customers.',
            tags: ['payment', 'billing', 'credit card'],
            department: 'finance',
            confidenceScore: 0.99,
            isActive: true,
            createdAt: '2024-01-13T09:20:00.000Z',
            updatedAt: '2024-01-13T09:20:00.000Z'
          },
          {
            _id: '4',
            category: 'services',
            question: 'Do you offer installation services?',
            answer: 'Yes, we offer professional installation services for all our products. Contact our sales team for more details.',
            tags: ['installation', 'services', 'support'],
            department: 'sales',
            confidenceScore: 0.92,
            isActive: true,
            createdAt: '2024-01-12T14:10:00.000Z',
            updatedAt: '2024-01-12T14:10:00.000Z'
          },
          {
            _id: '5',
            category: 'hr',
            question: 'What are your working hours?',
            answer: 'Our office hours are Monday to Friday, 9 AM to 6 PM. Support is available during these hours.',
            tags: ['hours', 'contact', 'support'],
            department: 'hr',
            confidenceScore: 0.96,
            isActive: true,
            createdAt: '2024-01-11T11:30:00.000Z',
            updatedAt: '2024-01-11T11:30:00.000Z'
          }
        ];
        
        // Filter based on search term if provided
        let filtered = mockEnquiries;
        if (params.query) {
          const searchTerm = params.query.toLowerCase();
          filtered = mockEnquiries.filter(enquiry => 
            enquiry.question.toLowerCase().includes(searchTerm) ||
            enquiry.answer.toLowerCase().includes(searchTerm) ||
            enquiry.tags.some(tag => tag.toLowerCase().includes(searchTerm))
          );
        }
        
        return {
          success: true,
          data: filtered,
          pagination: {
            total: filtered.length,
            page: 1,
            limit: 10,
            pages: 1
          }
        };
      }
      
      const response = await api.get('/enquiries/search', { params });
      return response;
    } catch (error) {
      console.error('Error searching enquiries:', error);
      throw error;
    }
  },

  updateEnquiry: async (id, updates) => {
    try {
      const response = await api.put(`/enquiries/${id}`, updates);
      return response;
    } catch (error) {
      console.error('Error updating enquiry:', error);
      throw error;
    }
  },

  deleteEnquiry: async (id) => {
    try {
      if (import.meta.env.MODE === 'development') {
        // Mock response for development
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
          success: true,
          message: 'Enquiry deactivated successfully'
        };
      }
      
      const response = await api.delete(`/enquiries/${id}`);
      return response;
    } catch (error) {
      console.error('Error deleting enquiry:', error);
      throw error;
    }
  }
};