import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { WelcomeCard } from './components/WelcomeCard';
import { CourseGrid } from './components/CourseGrid';
import { AIAssistant } from './components/AIAssistant';
import { Announcements } from './components/Announcements';
import { Circulars } from './components/Circulars';
import { FallingLeaves } from './components/FallingLeaves';
import { ResourceHub } from './pages/ResourceHub';

export default function App() {
  const [leafTrigger, setLeafTrigger] = useState(0);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavClick = (page: string) => {
    setLeafTrigger(prev => prev + 1);
    setCurrentPage(page);
  };

  const toggleSidebar = () => {
    setSidebarExpanded(prev => !prev);
  };

  return (
    <div className="flex min-h-screen bg-[#FAF7F3]">
      <FallingLeaves trigger={leafTrigger} />
      <Sidebar
        onNavClick={handleNavClick}
        expanded={sidebarExpanded}
        onToggle={toggleSidebar}
        currentPage={currentPage}
      />
      <main
        className="flex-1 p-8 transition-all duration-300"
        style={{ marginLeft: sidebarExpanded ? '256px' : '80px' }}
      >
        {currentPage === 'home' && (
          <>
            <WelcomeCard />
            <CourseGrid />
            <AIAssistant />
            <Announcements />
            <Circulars />
          </>
        )}
        {currentPage === 'resource-hub' && <ResourceHub />}
        {currentPage === 'ai-assistant' && <AIAssistant />}
        {currentPage === 'announcements' && <Announcements />}
        {currentPage === 'circulars' && <Circulars />}
      </main>
    </div>
  );
}