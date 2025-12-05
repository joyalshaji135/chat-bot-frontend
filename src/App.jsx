import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ChatProvider } from './context/ChatContext.jsx';
import Header from './components/layout/Header/Header.jsx';
import Sidebar from './components/layout/Sidebar/Sidebar.jsx';
// import Footer from './components/layout/Footer/Footer.jsx';
import HomePage from './pages/Home/Home.jsx';
import ChatPage from './pages/Chat/Chat.jsx';
import AdminPage from './pages/Admin/Admin.jsx';
import KnowledgeBasePage from './pages/KnowledgeBase/KnowledgeBase.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <ChatProvider>
        <div className="app">
          <Header />
          <div className="app-container">
            <Sidebar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                style: {
                  background: '#4cc9f0',
                },
              },
              error: {
                duration: 5000,
                style: {
                  background: '#f94144',
                },
              },
            }}
          />
        </div>
      </ChatProvider>
    </Router>
  );
}

export default App;