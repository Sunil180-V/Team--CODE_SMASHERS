
import React from 'react';
import { PenTool, Image, Video, Volume2, Rocket, Clock, Heart, Users } from 'lucide-react';
import ToolCard from '../components/ToolCard';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const tools = [
    { id: 'text', icon: PenTool, title: 'Event Copywriter', description: 'Draft captions, emails, and flyers for your next big fest.', color: 'bg-blue-500' },
    { id: 'image', icon: Image, title: 'Campus Designer', description: 'Generate high-quality posters and club logos instantly.', color: 'bg-purple-500' },
    { id: 'video', icon: Video, title: 'Promo Maker', description: 'Create stunning video trailers for campus events.', color: 'bg-rose-500' },
    { id: 'audio', icon: Volume2, title: 'Voice Over', description: 'Convert scripts into professional audio announcements.', color: 'bg-amber-500' },
    { id: 'app', icon: Rocket, title: 'Mini-App Builder', description: 'Assemble AI tools for your club without writing code.', color: 'bg-indigo-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome back, Somesh.</h1>
        <p className="text-slate-500">What are we building for the campus today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {tools.map(tool => (
          <ToolCard 
            key={tool.id} 
            {...tool} 
            onClick={() => onNavigate(tool.id)} 
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={20} className="text-slate-400" />
            <h2 className="text-xl font-bold">Recent Projects</h2>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <PenTool size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">TechFest 2024 Social Kit</h4>
                    <p className="text-xs text-slate-500">Edited 2 hours ago</p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                   <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-200 text-[10px] flex items-center justify-center font-bold">JD</div>
                   <div className="w-6 h-6 rounded-full border-2 border-white bg-green-200 text-[10px] flex items-center justify-center font-bold">AS</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <Heart size={20} className="text-rose-400" />
            <h2 className="text-xl font-bold">Shared with You</h2>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="text-lg font-bold mb-2">Collaboration is Key</h3>
               <p className="text-indigo-100 text-sm mb-4 leading-relaxed">
                 Invite your club members to co-produce posters and videos. Real-time edits are coming soon!
               </p>
               <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
                 Learn More
               </button>
             </div>
             <Users className="absolute -bottom-4 -right-4 text-white/10 w-32 h-32" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
