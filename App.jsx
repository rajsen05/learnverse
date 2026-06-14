import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RoadmapTree from './components/RoadmapTree';
import NodeDrawer from './components/NodeDrawer';
import Guides from './components/Guides';
import Projects from './components/Projects';
import CustomBuilder from './components/CustomBuilder';
import { roadmapsData } from './data/roadmapsData';
import { Code, Server, Terminal, ArrowRight, BookOpen, Layers, Brain, Smartphone, Shield, Database, Cpu, Globe, Activity, Gamepad, Coins, Lock } from 'lucide-react';

const getRoleIcon = (iconName) => {
  switch (iconName) {
    case 'brain': return <Brain size={24} />;
    case 'code': return <Code size={24} />;
    case 'server': return <Server size={24} />;
    case 'terminal': return <Terminal size={24} />;
    case 'smartphone': return <Smartphone size={24} />;
    case 'shield': return <Shield size={24} />;
    case 'database': return <Database size={24} />;
    case 'cpu': return <Cpu size={24} />;
    case 'globe': return <Globe size={24} />;
    case 'activity': return <Activity size={24} />;
    case 'gamepad': return <Gamepad size={24} />;
    case 'coins': return <Coins size={24} />;
    case 'lock': return <Lock size={24} />;
    default: return <Code size={24} />;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('roadmaps'); // 'roadmaps' | 'guides' | 'projects' | 'builder'
  const [activeRoadmap, setActiveRoadmap] = useState(null); // null | 'frontend' | 'backend' | 'devops'
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [progress, setProgress] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('learnverse_theme') || 'dark';
  });

  // Apply theme class to documentElement and persist
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
    localStorage.setItem('learnverse_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('learnverse_progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local storage progress", e);
      }
    }
  }, []);

  // Save progress to localStorage
  const updateProgress = (nodeId, status) => {
    const updated = { ...progress, [nodeId]: status };
    setProgress(updated);
    localStorage.setItem('learnverse_progress', JSON.stringify(updated));
  };

  // Reset progress helper (in case user wants to reset)
  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset all learning progress?")) {
      setProgress({});
      localStorage.removeItem('learnverse_progress');
    }
  };

  // Count total nodes across all roadmaps
  const allNodes = [];
  Object.values(roadmapsData).forEach(rm => {
    rm.nodes.forEach(n => {
      if (!allNodes.some(x => x.id === n.id)) {
        allNodes.push(n);
      }
    });
  });

  const totalCount = allNodes.length;
  const completedCount = allNodes.filter(n => progress[n.id] === 'completed').length;

  // Calculate stats for individual roadmaps
  const getRoadmapStats = (rmId) => {
    const nodes = roadmapsData[rmId].nodes;
    const total = nodes.length;
    const completed = nodes.filter(n => progress[n.id] === 'completed').length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  };

  const renderActiveContent = () => {
    if (activeTab === 'guides') {
      return <Guides searchQuery={searchQuery} />;
    }
    
    if (activeTab === 'projects') {
      return <Projects searchQuery={searchQuery} />;
    }
    
    if (activeTab === 'builder') {
      return <CustomBuilder />;
    }

    // Roadmaps tab
    if (activeRoadmap) {
      const rm = roadmapsData[activeRoadmap];
      const stats = getRoadmapStats(activeRoadmap);
      const activeNodeStatus = selectedNode ? (progress[selectedNode.id] || 'unstarted') : 'unstarted';

      return (
        <div className="roadmap-view-container">
          <div className="roadmap-view-header">
            <div className="view-header-details">
              <button className="back-btn" onClick={() => { setActiveRoadmap(null); setSelectedNode(null); }}>
                &larr; Back to Dashboard
              </button>
              <h2>{rm.title} Path</h2>
              <p>{rm.description}</p>
            </div>
            
            <div className="view-header-stats">
              <div className="stat-item">
                <div className="stat-val">{stats.percent}%</div>
                <div className="stat-lbl">Completed</div>
              </div>
              <div className="stat-item" style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
                <div className="stat-val">{stats.completed}/{stats.total}</div>
                <div className="stat-lbl">Topics Done</div>
              </div>
            </div>
          </div>

          <RoadmapTree 
            roadmap={rm} 
            progress={progress} 
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
            searchQuery={searchQuery}
          />

          <NodeDrawer 
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            status={activeNodeStatus}
            setStatus={updateProgress}
          />
        </div>
      );
    }

    // Dashboard grid view (All Roadmaps)
    const filteredRoadmaps = Object.values(roadmapsData).filter(rm => {
      const categoryMatch = selectedCategory === 'All' || rm.category === selectedCategory;
      const searchMatch = !searchQuery || 
        rm.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        rm.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (rm.lang && rm.lang.toLowerCase().includes(searchQuery.toLowerCase())) || 
        rm.category.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });

    const categories = [
      'All', 
      'Web Development', 
      'Mobile Development', 
      'Data Science & AI/ML', 
      'DevOps & Cloud', 
      'Cybersecurity', 
      'Specialized Engineering'
    ];

    const getShortCategoryName = (name) => {
      if (name === 'Web Development') return 'Web Dev';
      if (name === 'Mobile Development') return 'Mobile';
      if (name === 'Data Science & AI/ML') return 'Data & AI';
      if (name === 'DevOps & Cloud') return 'Cloud & DevOps';
      if (name === 'Specialized Engineering') return 'Specialized';
      return name;
    };

    return (
      <div>
        <div className="hero-section">
          <h1 className="hero-title">LearnVerse Roadmaps</h1>
          <p className="hero-subtitle">
            Navigate your tech education with interactive learning paths, comparison guides, and curated developer resources.
          </p>
        </div>

        <div>
          <div className="category-filter-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {getShortCategoryName(cat)}
              </button>
            ))}
          </div>

          <h2 className="section-title">
            <Layers size={22} className="logo-icon" />
            Developer Roadmaps ({filteredRoadmaps.length})
          </h2>
          
          <div className="roadmaps-grid">
            {filteredRoadmaps.map(rm => (
              <div className="roadmap-card" key={rm.id} onClick={() => setActiveRoadmap(rm.id)}>
                <div className="card-header">
                  <div>
                    <span className="card-cat-badge">{getShortCategoryName(rm.category)}</span>
                    <h3 className="card-title" style={{ marginTop: '0.40rem' }}>{rm.title}</h3>
                    <p className="card-desc">
                      {rm.description}
                    </p>
                  </div>
                  <div className="card-icon-wrapper">
                    {getRoleIcon(rm.icon)}
                  </div>
                </div>
                <div className="card-footer">
                  <div className="card-stats">
                    <span>{getRoadmapStats(rm.id).percent}% completed</span>
                    <span>•</span>
                    <span>{rm.nodes.length} topics</span>
                  </div>
                  <span className="card-action">
                    View Path <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Info Box / Reset progress */}
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ maxWidth: '650px' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Start tracking your learning progress!</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Click on any node in the roadmaps to open the study guide and set status to "In Progress" or "Completed". Your milestones are automatically stored locally in your browser cache.
              </p>
            </div>
            {completedCount > 0 && (
              <button 
                onClick={resetProgress}
                style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.15)'}
                onMouseOut={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.1)'}
              >
                Reset Progress Data
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); if (tab !== 'roadmaps') setActiveRoadmap(null); }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        completedCount={completedCount}
        totalCount={totalCount}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="main-content">
        {renderActiveContent()}
      </main>

      <footer className="footer">
        <div className="footer-links">
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setActiveTab('roadmaps'); setActiveRoadmap(null); }}>Roadmaps</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setActiveTab('guides'); }}>Guides</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setActiveTab('projects'); }}>Projects</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setActiveTab('builder'); }}>Timeline Builder</a>
        </div>
        <p>&copy; 2026 LearnVerse. All rights reserved. Interactive roadmaps for developers.</p>
      </footer>
    </div>
  );
}
