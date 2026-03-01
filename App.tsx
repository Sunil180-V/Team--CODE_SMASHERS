
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import TextGenerator from './views/TextGenerator';
import ImageGenerator from './views/ImageGenerator';
import AppMaker from './views/AppMaker';
import VideoGenerator from './views/VideoGenerator';
import AudioGenerator from './views/AudioGenerator';

// Mock views for those not fully implemented
const PlaceholderView: React.FC<{ name: string }> = ({ name }) => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400">
    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
       <span className="text-2xl">🚧</span>
    </div>
    <h3 className="text-lg font-bold text-slate-600">{name} is under development</h3>
    <p className="max-w-md text-center text-sm">We're fine-tuning the multimodal pipeline for campus-scale deployment.</p>
  </div>
);

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveView} />;
      case 'text':
        return <TextGenerator />;
      case 'image':
        return <ImageGenerator />;
      case 'video':
        return <VideoGenerator />;
      case 'audio':
        return <AudioGenerator />;
      case 'app':
        return <AppMaker />;
      case 'collab':
        return <PlaceholderView name="Collaboration Workspace" />;
      default:
        return <Dashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <Layout activeView={activeView} onNavigate={setActiveView}>
      {renderView()}
    </Layout>
  );
};

export default App;
