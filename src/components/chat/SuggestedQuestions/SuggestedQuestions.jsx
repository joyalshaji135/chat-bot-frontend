import React from 'react';
import { FaLightbulb, FaChevronRight } from 'react-icons/fa';
import './SuggestedQuestions.css';

const SuggestedQuestions = ({ questions, onQuestionClick }) => {
  const categories = {
    general: ['What are your business hours?', 'How can I contact support?'],
    products: ['What products do you offer?', 'What are the specifications?'],
    support: ['How do I reset my password?', 'Where can I find documentation?']
  };

  const getQuestionIcon = (question) => {
    if (question.toLowerCase().includes('hour')) return '🕐';
    if (question.toLowerCase().includes('contact')) return '📞';
    if (question.toLowerCase().includes('product')) return '📦';
    if (question.toLowerCase().includes('password')) return '🔒';
    return '💡';
  };

  return (
    <div className="suggested-questions">
      <div className="suggested-questions-header">
        <FaLightbulb className="suggestions-icon" />
        <h3 className="suggestions-title">Suggested Questions</h3>
      </div>
      
      <div className="suggestions-grid">
        {questions.map((question, index) => (
          <button
            key={index}
            className="suggestion-card"
            onClick={() => onQuestionClick(question)}
            title={`Ask: ${question}`}
          >
            <div className="suggestion-content">
              <span className="suggestion-icon">
                {getQuestionIcon(question)}
              </span>
              <span className="suggestion-text">
                {question.length > 50 ? question.substring(0, 50) + '...' : question}
              </span>
            </div>
            <FaChevronRight className="suggestion-arrow" />
          </button>
        ))}
      </div>
      
      {/* Quick Categories */}
      <div className="quick-categories">
        <span className="categories-label">Quick categories:</span>
        <div className="categories-tags">
          {Object.keys(categories).map(category => (
            <button
              key={category}
              className="category-tag"
              onClick={() => onQuestionClick(categories[category][0])}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuggestedQuestions;