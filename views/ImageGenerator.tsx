
import React, { useState } from 'react';
import { Sparkles, Download, Share2, Square, Tv, Tablet, RotateCcw } from 'lucide-react';
import { generateCampusImage } from '../services/gemini';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await generateCampusImage(prompt, aspectRatio);
      setImageUrl(res);
    } catch (err) {
      console.error(err);
      alert("Image generation failed. Try a more descriptive prompt.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">Campus Designer</h1>
            <p className="text-slate-500">Create visuals for posters, social media, and presentations.</p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Visual Description</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-40 p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="E.g., A minimalist poster for a university chess tournament, neon lights, 3D render style..."
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Aspect Ratio</label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: '1:1', icon: Square, label: 'Post' },
                { id: '16:9', icon: Tv, label: 'Banner' },
                { id: '9:16', icon: Tablet, label: 'Story' },
              ].map((ratio) => (
                <button
                  key={ratio.id}
                  onClick={() => setAspectRatio(ratio.id as any)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                    aspectRatio === ratio.id ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                  }`}
                >
                  <ratio.icon size={20} className="mb-2" />
                  <span className="text-xs font-bold uppercase">{ratio.label}</span>
                  <span className="text-[10px] opacity-70">{ratio.id}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg"
          >
            {loading ? <RotateCcw className="animate-spin" /> : <Sparkles />}
            {loading ? 'Designing Visual...' : 'Generate Artwork'}
          </button>
        </div>

        <div className="relative">
          <div className={`w-full aspect-square rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center relative shadow-inner`}>
            {loading ? (
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-slate-400 font-medium">Mixing colors & pixels...</p>
              </div>
            ) : imageUrl ? (
              <img src={imageUrl} alt="Generated" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-12">
                <ImageIcon size={64} className="text-slate-200 mx-auto mb-4" />
                <p className="text-slate-400 font-medium">Your creation will appear here</p>
              </div>
            )}
          </div>

          {imageUrl && !loading && (
            <div className="mt-6 flex gap-4 animate-in slide-in-from-top-2">
              <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                <Download size={18} /> Download
              </button>
              <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                <Share2 size={18} /> Share to Club
              </button>
            </div>
          )}
          
          <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-[11px] text-indigo-700 leading-relaxed">
            <strong>CampusGen Usage Policy:</strong> Images generated are for campus use only. Please credit 'AI via CampusGen' when publishing on official university channels.
          </div>
        </div>
      </div>
    </div>
  );
};

const ImageIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

export default ImageGenerator;
