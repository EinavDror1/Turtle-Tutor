import { useState } from 'react';
import { ChatScreen } from './components/ChatScreen';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard'>('chat');

  return (
    <div className="size-full">
      {/* View Toggle - Fixed position for easy switching */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 bg-card/90 backdrop-blur-md rounded-full p-1.5 shadow-lg border border-border">
        <button
          onClick={() => setCurrentView('chat')}
          className={`px-5 py-2.5 rounded-full transition-all duration-200 ${
            currentView === 'chat'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted text-muted-foreground'
          }`}
        >
          💬 Chat
        </button>
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`px-5 py-2.5 rounded-full transition-all duration-200 ${
            currentView === 'dashboard'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted text-muted-foreground'
          }`}
        >
          📊 Dashboard
        </button>
      </div>

      {currentView === 'chat' ? <ChatScreen /> : <Dashboard />}
    </div>
  );
}