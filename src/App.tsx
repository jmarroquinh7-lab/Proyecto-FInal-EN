/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Clients } from './pages/Clients';
import { Professionals } from './pages/Professionals';
import { Login } from './pages/Login';
import { Contact } from './pages/Contact';
import { ProfessionalDashboard } from './pages/ProfessionalDashboard';
import { ClientRequests } from './pages/ClientRequests';
import { Chat } from './pages/Chat';
import { Pricing } from './pages/Pricing';
import { Testimonials } from './pages/Testimonials';
import { About } from './pages/About';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { Blog } from './pages/Blog';
import { serviceRequests as initialRequests } from './data';
import { ServiceRequest } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState<'client' | 'professional' | null>(null);
  const [requests, setRequests] = useState<ServiceRequest[]>(initialRequests);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const addRequest = (newRequest: ServiceRequest) => {
    setRequests(prev => [newRequest, ...prev]);
    setCurrentPage('requests');
  };

  const updateRequestStatus = (id: string, status: ServiceRequest['status'], extra?: Partial<ServiceRequest>) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status, ...extra } : r));
  };

  const goToChat = (profId: string) => {
    setActiveChatId(profId);
    setCurrentPage('chat');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setPage={setCurrentPage} />;
      case 'services':
        return <Services onHire={() => setCurrentPage('professionals')} />;
      case 'clients':
        return <Clients />;
      case 'professionals':
        return <Professionals onHire={addRequest} />;
      case 'login':
        return <Login setPage={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      case 'dashboard':
        return <ProfessionalDashboard requests={requests} onUpdateStatus={updateRequestStatus} />;
      case 'requests':
        return <ClientRequests requests={requests} onChat={goToChat} onUpdateStatus={updateRequestStatus} onAddRequest={addRequest} />;
      case 'chat':
        return <Chat activeChatId={activeChatId} onSetActiveChat={setActiveChatId} />;
      case 'pricing':
        return <Pricing />;
      case 'testimonials':
        return <Testimonials />;
      case 'about':
        return <About />;
      case 'privacy':
        return <Privacy />;
      case 'terms':
        return <Terms />;
      case 'blog':
        return <Blog />;
      default:
        return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentPage !== 'login' && <Footer setPage={setCurrentPage} />}
    </div>
  );
}

