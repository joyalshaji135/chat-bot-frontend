import React, { useState, useEffect } from 'react';
import { 
  FaUsers, 
  FaChartBar, 
  FaCog, 
  FaDatabase, 
  FaPlus, 
  FaEdit, 
  FaTrash,
  FaSearch,
  FaFilter,
  FaDownload
} from 'react-icons/fa';
import { enquiryService } from '../../services/enquiry.service';
import { toast } from 'react-hot-toast';
import './Admin.css';

const AdminPage = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    highPriority: 0,
    lastUpdated: ''
  });

  const categories = [
    'all', 'products', 'services', 'support', 'billing', 'hr', 'technical', 'general'
  ];

  useEffect(() => {
    fetchEnquiries();
    fetchStats();
  }, []);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const response = await enquiryService.searchEnquiries({
        limit: 50,
        page: 1
      });
      
      if (response.success) {
        setEnquiries(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch enquiries');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    // Mock stats for now
    setStats({
      total: 125,
      active: 118,
      highPriority: 15,
      lastUpdated: new Date().toLocaleDateString()
    });
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredEnquiries = enquiries.filter(enquiry => {
    const matchesSearch = enquiry.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         enquiry.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || enquiry.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDeleteEnquiry = async (id) => {
    if (window.confirm('Are you sure you want to delete this enquiry?')) {
      try {
        const response = await enquiryService.deleteEnquiry(id);
        if (response.success) {
          toast.success('Enquiry deleted successfully');
          fetchEnquiries();
        }
      } catch (error) {
        toast.error('Failed to delete enquiry');
      }
    }
  };

  const handleExportData = () => {
    toast.success('Export feature coming soon!');
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Manage your chatbot knowledge base and analytics</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon total">
            <FaDatabase />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{stats.total}</h3>
            <p className="stat-label">Total Enquiries</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon active">
            <FaUsers />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{stats.active}</h3>
            <p className="stat-label">Active Enquiries</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon priority">
            <FaChartBar />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{stats.highPriority}</h3>
            <p className="stat-label">High Priority</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon updated">
            <FaCog />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{stats.lastUpdated}</h3>
            <p className="stat-label">Last Updated</p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="action-bar">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search enquiries..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        <div className="filters">
          <FaFilter className="filter-icon" />
          <select 
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="action-buttons">
          <button className="btn btn-primary">
            <FaPlus /> Add New
          </button>
          <button className="btn btn-secondary" onClick={handleExportData}>
            <FaDownload /> Export
          </button>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="enquiries-table-container">
        <div className="table-header">
          <h3 className="table-title">Knowledge Base Enquiries</h3>
          <span className="table-count">
            Showing {filteredEnquiries.length} of {enquiries.length} enquiries
          </span>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loader"></div>
            <p>Loading enquiries...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="enquiries-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Category</th>
                  <th>Department</th>
                  <th>Confidence</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      No enquiries found. Add some to get started!
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.slice(0, 10).map(enquiry => (
                    <tr key={enquiry._id}>
                      <td className="question-cell">
                        <div className="question-text">{enquiry.question}</div>
                      </td>
                      <td>
                        <span className={`category-badge ${enquiry.category}`}>
                          {enquiry.category}
                        </span>
                      </td>
                      <td>
                        <span className="department-tag">
                          {enquiry.department}
                        </span>
                      </td>
                      <td>
                        <div className="confidence-meter">
                          <div 
                            className="confidence-fill"
                            style={{ width: `${(enquiry.confidenceScore || 0.5) * 100}%` }}
                          />
                          <span className="confidence-value">
                            {Math.round((enquiry.confidenceScore || 0.5) * 100)}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${enquiry.isActive ? 'active' : 'inactive'}`}>
                          {enquiry.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons-cell">
                          <button 
                            className="btn-icon edit-btn"
                            title="Edit"
                          >
                            <FaEdit />
                          </button>
                          <button 
                            className="btn-icon delete-btn"
                            onClick={() => handleDeleteEnquiry(enquiry._id)}
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions Panel */}
      <div className="quick-actions-panel">
        <h3 className="panel-title">Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card">
            <div className="action-icon">
              <FaPlus />
            </div>
            <h4>Add FAQ</h4>
            <p>Add new question to knowledge base</p>
          </button>

          <button className="action-card">
            <div className="action-icon">
              <FaDatabase />
            </div>
            <h4>Import Data</h4>
            <p>Bulk import from CSV/Excel</p>
          </button>

          <button className="action-card">
            <div className="action-icon">
              <FaChartBar />
            </div>
            <h4>View Analytics</h4>
            <p>Detailed usage statistics</p>
          </button>

          <button className="action-card">
            <div className="action-icon">
              <FaCog />
            </div>
            <h4>Settings</h4>
            <p>Configure chatbot settings</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;