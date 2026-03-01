
import React, { useState } from 'react';
import { Send, Sparkles, Copy, Check, RotateCcw } from 'lucide-react';
import { generateCampusText } from '../services/gemini';

const TextGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [type, setType] = useState('event');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const instructions = `You are an AI assistant for university students. 
      Generate creative, energetic, and professional campus ${type} copy. 
      Include emojis, call-to-actions, and relevant tags.`;
      const res = await generateCampusText(prompt, instructions);
      setResult(res || '');
    } catch (err) {
      console.error(err);
      setResult("Oops! Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex gap-2">
          {['event', 'email', 'social', 'blog'].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                type === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        
        <div className="p-8">
          <label className="block text-sm font-bold text-slate-700 mb-2">What are you drafting?</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none mb-6"
            placeholder="E.g., A catchy caption for the upcoming Hackathon event on Friday night..."
          />
          
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200"
          >
            {loading ? (
              <RotateCcw className="animate-spin" size={20} />
            ) : (
              <>
                <Sparkles size={20} />
                Generate Magic Copy
              </>
            )}
          </button>
        </div>

        {result && (
          <div className="p-8 bg-slate-50 border-t border-slate-200 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">Generated Draft</h3>
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-700 whitespace-pre-wrap leading-relaxed shadow-sm">
              {result}
            </div>
            <div className="mt-4 flex items-center gap-4 text-[10px] text-slate-400 font-medium uppercase tracking-widest">
              <span>Safety checked</span>
              <span>•</span>
              <span>Bias Filtered</span>
              <span>•</span>
              <span>AI Generated</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextGenerator;
