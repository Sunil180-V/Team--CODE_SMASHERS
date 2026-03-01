
import React, { useState } from 'react';
import { Video, Play, Sparkles, RotateCcw, Download, Info } from 'lucide-react';
import { generateCampusVideo } from '../services/gemini';

const VideoGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setVideoUrl('');
    try {
      const url = await generateCampusVideo(prompt, setStatus);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      alert("Video generation failed. Veo might be busy or the prompt was flagged.");
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">Campus Promo Maker</h1>
            <p className="text-slate-500 text-sm leading-relaxed">
              Transform club event descriptions into cinematic high-definition video clips. 
              Ideal for Instagram Reels, TikTok, or campus digital signage.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Cinematic Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none mb-4 text-sm font-medium"
              placeholder="E.g., A futuristic 3D animation of a university campus at night with neon lights and flying drones, smooth camera pan..."
            />
            
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-md"
            >
              {loading ? <RotateCcw className="animate-spin" size={18} /> : <Video size={18} />}
              {loading ? 'Synthesizing...' : 'Generate 16:9 Video'}
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
            <Info className="text-blue-500 shrink-0" size={18} />
            <p className="text-[11px] text-blue-700 leading-relaxed">
              <strong>Note:</strong> Video generation takes 1-3 minutes. We use the <strong>Veo-3.1-Fast</strong> model to ensure high quality with reduced latency.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="w-full aspect-video bg-slate-900 rounded-3xl overflow-hidden border-4 border-slate-800 shadow-2xl flex items-center justify-center">
            {loading ? (
              <div className="text-center p-8">
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-400" size={24} />
                </div>
                <h4 className="text-white font-bold mb-2 text-lg">Creating Motion...</h4>
                <div className="bg-slate-800/50 px-4 py-2 rounded-lg inline-block">
                   <p className="text-indigo-300 font-mono text-xs uppercase tracking-widest">{status}</p>
                </div>
              </div>
            ) : videoUrl ? (
              <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-12">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Play className="text-slate-600" size={32} />
                </div>
                <p className="text-slate-500 font-medium">Render preview will appear here</p>
              </div>
            )}
          </div>

          {videoUrl && !loading && (
            <div className="mt-6 animate-in slide-in-from-top-4">
              <a 
                href={videoUrl} 
                download="campus_promo.mp4"
                className="w-full bg-white border border-slate-200 text-slate-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
              >
                <Download size={18} /> Download Master Clip
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;
