import React, { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaBook, 
  FaFileAlt, 
  FaTags, 
  FaCalendarAlt,
  FaEye,
  FaDownload,
  FaShare,
  FaFilter
} from 'react-icons/fa';
import { enquiryService } from '../../services/enquiry.service';
import { toast } from 'react-hot-toast';
import './KnowledgeBase.css';

const KnowledgeBasePage = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [expandedItem, setExpandedItem] = useState(null);

  const categories = ['all', 'products', 'services', 'support', 'billing', 'hr', 'technical', 'general'];
  const departments = ['all', 'sales', 'support', 'technical', 'hr', 'finance', 'marketing'];

  useEffect(() => {
    fetchKnowledgeBase();
  }, []);

  useEffect(() => {
    filterEnquiries();
  }, [searchTerm, selectedCategory, selectedDepartment, enquiries]);

  const fetchKnowledgeBase = async () => {
    try {
      setLoading(true);
      const response = await enquiryService.searchEnquiries({
        limit: 100,
        page: 1
      });
      
      if (response.success) {
        setEnquiries(response.data);
        setFilteredEnquiries(response.data);
      }
    } catch (error) {
      toast.error('Failed to load knowledge base');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterEnquiries = () => {
    let filtered = enquiries;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if (selectedDepartment !== 'all') {
      filtered = filtered.filter(item => item.department === selectedDepartment);
    }

    setFilteredEnquiries(filtered);
  };

  const toggleExpand = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const handleShare = async (item) => {
    const shareData = {
      title: item.question,
      text: item.answer.substring(0, 200) + '...',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${item.question}\n\n${item.answer}`);
        toast.success('Copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      products: '📦',
      services: '🛠️',
      support: '💬',
      billing: '💰',
      hr: '👥',
      technical: '🔧',
      general: '📝'
    };
    return icons[category] || '📄';
  };

  return (
    <div className="knowledge-base-page">
      {/* Header */}
      <div className="kb-header">
        <div className="kb-header-content">
          <div className="kb-header-icon">
            <FaBook />
          </div>
          <div>
            <h1 className="page-title">Knowledge Base</h1>
            <p className="page-subtitle">
              Browse our comprehensive collection of frequently asked questions and company information
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="kb-filters-section">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search knowledge base..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-count">
            {filteredEnquiries.length} results
          </span>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <FaFilter className="filter-icon" />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <FaTags className="filter-icon" />
            <select 
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="filter-select"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept.charAt(0).toUpperCase() + dept.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="kb-stats">
        <div className="stat-item">
          <div className="stat-number">{enquiries.length}</div>
          <div className="stat-label">Total Articles</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">
            {new Set(enquiries.map(e => e.category)).size}
          </div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">
            {new Set(enquiries.map(e => e.department)).size}
          </div>
          <div className="stat-label">Departments</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">
            {enquiries.filter(e => e.isActive).length}
          </div>
          <div className="stat-label">Active</div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading knowledge base...</p>
        </div>
      ) : (
        <div className="kb-content">
          {filteredEnquiries.length === 0 ? (
            <div className="empty-state">
              <FaBook className="empty-icon" />
              <h3>No articles found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="articles-grid">
              {filteredEnquiries.map(item => (
                <div 
                  key={item._id} 
                  className={`article-card ${expandedItem === item._id ? 'expanded' : ''}`}
                >
                  <div className="article-header" onClick={() => toggleExpand(item._id)}>
                    <div className="article-icon">
                      {getCategoryIcon(item.category)}
                    </div>
                    <div className="article-info">
                      <h3 className="article-title">{item.question}</h3>
                      <div className="article-meta">
                        <span className="meta-item">
                          <FaTags /> {item.category}
                        </span>
                        <span className="meta-item">
                          <FaFileAlt /> {item.department}
                        </span>
                        <span className="meta-item">
                          <FaCalendarAlt /> {new Date(item.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="expand-indicator">
                      {expandedItem === item._id ? '−' : '+'}
                    </div>
                  </div>
                  
                  {expandedItem === item._id && (
                    <div className="article-content">
                      <div className="article-answer">
                        <h4>Answer</h4>
                        <p>{item.answer}</p>
                      </div>
                      
                      {item.tags && item.tags.length > 0 && (
                        <div className="article-tags">
                          <h4>Tags</h4>
                          <div className="tags-container">
                            {item.tags.map((tag, index) => (
                              <span key={index} className="tag">{tag}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="article-footer">
                        <div className="confidence-indicator">
                          <div 
                            className="confidence-bar"
                            style={{ width: `${(item.confidenceScore || 0.5) * 100}%` }}
                          />
                          <span>Confidence: {Math.round((item.confidenceScore || 0.5) * 100)}%</span>
                        </div>
                        
                        <div className="article-actions">
                          <button 
                            className="action-btn view-btn"
                            title="View Details"
                          >
                            <FaEye />
                          </button>
                          <button 
                            className="action-btn share-btn"
                            onClick={() => handleShare(item)}
                            title="Share"
                          >
                            <FaShare />
                          </button>
                          <button 
                            className="action-btn download-btn"
                            title="Download"
                          >
                            <FaDownload />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Categories Overview */}
      <div className="categories-section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {categories.filter(c => c !== 'all').map(category => (
            <div 
              key={category} 
              className="category-card"
              onClick={() => setSelectedCategory(category)}
            >
              <div className="category-icon">
                {getCategoryIcon(category)}
              </div>
              <h3 className="category-name">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <div className="category-count">
                {enquiries.filter(e => e.category === category).length} articles
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBasePage;